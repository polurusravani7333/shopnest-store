import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import Rating from "./Rating.jsx";
import { formatCategory, formatPrice } from "../utils/format.js";

function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  function handleAdd() {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200); // reset the button text
  }

  return (
    <article className="product-card">
      <Link to={`/product/${product.id}`} className="product-image-wrap">
        <img src={product.image} alt={product.title} loading="lazy" />
      </Link>
      <div className="product-body">
        <p className="product-category">{formatCategory(product.category)}</p>
        <h3 className="product-title">
          <Link to={`/product/${product.id}`}>{product.title}</Link>
        </h3>
        <Rating rate={product.rating?.rate} count={product.rating?.count} />
        <div className="product-footer">
          <span className="price">{formatPrice(product.price)}</span>
          <button className={added ? "btn btn-small btn-added" : "btn btn-small btn-primary"} onClick={handleAdd}>
            {added ? "Added ✓" : "Add to cart"}
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
