import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getProduct } from "../api/fakeStore.js";
import { useCart } from "../context/CartContext.jsx";
import Loader from "../components/Loader.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";
import Rating from "../components/Rating.jsx";
import { formatCategory, formatPrice } from "../utils/format.js";

function ProductDetails() {
  const { id } = useParams(); // the ":id" part of /product/:id
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    setError(null);
    setQuantity(1);

    getProduct(id)
      .then((data) => {
        if (!ignore) setProduct(data);
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [id, reloadKey]);

  function handleAdd() {
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  if (loading) return <Loader message="Loading product…" />;
  if (error) return <ErrorMessage message={error} onRetry={() => setReloadKey((k) => k + 1)} />;

  if (!product) {
    return (
      <div className="state-box">
        <h2>This product doesn’t exist</h2>
        <p>It may have been removed, or the link is wrong.</p>
        <Link to="/" className="btn btn-primary">
          Back to shop
        </Link>
      </div>
    );
  }

  return (
    <>
      <button className="back-link" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <section className="details">
        <div className="details-image">
          <img src={product.image} alt={product.title} />
        </div>

        <div className="details-info">
          <p className="product-category">{formatCategory(product.category)}</p>
          <h1>{product.title}</h1>
          <Rating rate={product.rating?.rate} count={product.rating?.count} />
          <p className="details-price">{formatPrice(product.price)}</p>
          <p className="details-description">{product.description}</p>

          <div className="details-actions">
            <div className="qty" aria-label="Quantity">
              <button onClick={() => setQuantity((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">
                −
              </button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity((q) => q + 1)} aria-label="Increase quantity">
                +
              </button>
            </div>
            <button className={added ? "btn btn-added" : "btn btn-primary"} onClick={handleAdd}>
              {added ? `Added ${quantity} to cart ✓` : "Add to cart"}
            </button>
          </div>

          <Link to="/cart" className="text-link">
            View cart
          </Link>
        </div>
      </section>
    </>
  );
}

export default ProductDetails;
