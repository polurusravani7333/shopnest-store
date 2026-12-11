import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { formatPrice } from "../utils/format.js";
import CheckoutSteps from "../components/CheckoutSteps.jsx";

function Cart() {
  const { cartItems, cartCount, cartTotal, updateQuantity, removeFromCart, clearCart } = useCart();
  if (cartItems.length === 0) {
    return (
      <div className="state-box">
        <h2>Your cart is empty</h2>
        <p>Browse the shop and add a few things you like.</p>
        <Link to="/" className="btn btn-primary">
          Start shopping
        </Link>
      </div>
    );
  }

  return (
    <>
      <CheckoutSteps current={0} />
      <div className="page-head">
        <h1>Your cart</h1>
        <button className="text-link danger" onClick={clearCart}>
          Remove all items
        </button>
      </div>

      <div className="cart-layout">
        <ul className="cart-list">
          {cartItems.map((item) => (
            <li key={item.id} className="cart-item">
              <Link to={`/product/${item.id}`} className="cart-thumb">
                <img src={item.image} alt={item.title} />
              </Link>

              <div className="cart-item-info">
                <Link to={`/product/${item.id}`} className="cart-item-title">
                  {item.title}
                </Link>
                <span className="muted">{formatPrice(item.price)} each</span>
                <button className="text-link danger" onClick={() => removeFromCart(item.id)}>
                  Remove
                </button>
              </div>

              <div className="qty">
                <button onClick={() => updateQuantity(item.id, item.quantity - 1)} aria-label={`Decrease quantity of ${item.title}`}>
                  −
                </button>
                <span>{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, item.quantity + 1)} aria-label={`Increase quantity of ${item.title}`}>
                  +
                </button>
              </div>

              <strong className="cart-line-total">{formatPrice(item.price * item.quantity)}</strong>
            </li>
          ))}
        </ul>

        <aside className="summary">
          <h2>Order summary</h2>
          <div className="summary-row">
            <span>Items</span>
            <span>{cartCount}</span>
          </div>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>{formatPrice(cartTotal)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>Free</span>
          </div>
          <div className="summary-row summary-total">
            <span>Total</span>
            <span>{formatPrice(cartTotal)}</span>
          </div>
          <Link to="/checkout" className="btn btn-primary btn-block">
            Proceed to checkout
          </Link>
          <Link to="/" className="text-link center">
            Continue shopping
          </Link>
        </aside>
      </div>
    </>
  );
}

export default Cart;
