import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import FormField from "../components/FormField.jsx";
import CheckoutSteps from "../components/CheckoutSteps.jsx";
import indianStates from "../data/indianStates.js";
import { validateAddress } from "../utils/validateAddress.js";
import { formatPrice } from "../utils/format.js";

const EMPTY_FORM = {
  name: "",
  mobile: "",
  house: "",
  street: "",
  city: "",
  state: "",
  pincode: "",
};

const SHIPPING_FEE = 0; // free delivery

// Creates an order number like "SN-20261211-4821"
function createOrderId() {
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const random = Math.floor(1000 + Math.random() * 9000);
  return `SN-${date}-${random}`;
}

function Checkout() {
  const { cartItems, cartCount, cartTotal, clearCart } = useCart();

  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [placing, setPlacing] = useState(false);
  const [order, setOrder] = useState(null); // filled after the order is placed

  const total = cartTotal + SHIPPING_FEE;

  // One change-handler for every input: it uses the input's "name" attribute.
  function handleChange(e) {
    const { name, value } = e.target;
    let cleanValue = value;
    // Allow only digits in mobile and PIN code, and limit their length.
    if (name === "mobile") cleanValue = value.replace(/\D/g, "").slice(0, 10);
    if (name === "pincode") cleanValue = value.replace(/\D/g, "").slice(0, 6);

    setForm((prev) => ({ ...prev, [name]: cleanValue }));
    // Clear that field's error as soon as the user edits it.
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  function handleSubmit(e) {
    e.preventDefault(); // stop the browser from reloading the page

    const foundErrors = validateAddress(form);
    setErrors(foundErrors);
    if (Object.keys(foundErrors).length > 0) {
      // Move focus to the first field with a problem.
      const firstField = Object.keys(foundErrors)[0];
      document.getElementById(firstField)?.focus();
      return;
    }

    setPlacing(true);
    // Simulate a short wait, like a real server request.
    setTimeout(() => {
      const newOrder = {
        id: createOrderId(),
        placedAt: new Date().toLocaleString("en-IN"),
        items: cartItems,
        itemCount: cartCount,
        subtotal: cartTotal,
        shipping: SHIPPING_FEE,
        total,
        paymentMethod: "Cash on Delivery",
        address: { ...form },
      };

      // Keep a history of orders in localStorage (optional extra).
      try {
        const saved = JSON.parse(localStorage.getItem("shopnest-orders") || "[]");
        localStorage.setItem("shopnest-orders", JSON.stringify([newOrder, ...saved]));
      } catch {
        // ignore storage errors
      }

      setOrder(newOrder);
      clearCart();
      setPlacing(false);
      window.scrollTo(0, 0);
    }, 800);
  }

  /* ---------- Step 5: Order confirmation ---------- */
  if (order) {
    const a = order.address;
    return (
      <>
        <CheckoutSteps current={2} />
        <section className="confirmation">
          <div className="confirm-icon" aria-hidden="true">✓</div>
          <h1>Order placed successfully</h1>
          <p className="muted">
            Thank you, {a.name}. Your order number is <strong>{order.id}</strong>. Keep{" "}
            {formatPrice(order.total)} ready to pay when it’s delivered.
          </p>

          <div className="confirm-grid">
            <div className="confirm-card">
              <h2>Delivering to</h2>
              <p>
                {a.name}
                <br />
                {a.house}, {a.street}
                <br />
                {a.city}, {a.state} – {a.pincode}
                <br />
                Mobile: {a.mobile}
              </p>
            </div>
            <div className="confirm-card">
              <h2>Order details</h2>
              <p>
                Placed on: {order.placedAt}
                <br />
                Items: {order.itemCount}
                <br />
                Payment: {order.paymentMethod}
                <br />
                Amount to pay: <strong>{formatPrice(order.total)}</strong>
              </p>
            </div>
          </div>

          <ul className="confirm-items">
            {order.items.map((item) => (
              <li key={item.id}>
                <span>
                  {item.title} × {item.quantity}
                </span>
                <span>{formatPrice(item.price * item.quantity)}</span>
              </li>
            ))}
          </ul>

          <Link to="/" className="btn btn-primary">
            Continue shopping
          </Link>
        </section>
      </>
    );
  }

  /* ---------- Empty cart: nothing to check out ---------- */
  if (cartItems.length === 0) {
    return (
      <div className="state-box">
        <h2>Your cart is empty</h2>
        <p>Add some products to your cart before checking out.</p>
        <Link to="/" className="btn btn-primary">
          Start shopping
        </Link>
      </div>
    );
  }

  /* ---------- Steps 2–4: Address, summary, payment ---------- */
  return (
    <>
      <CheckoutSteps current={1} />
      <div className="page-head">
        <h1>Checkout</h1>
        <Link to="/cart" className="text-link">
          Back to cart
        </Link>
      </div>

      <form className="checkout-layout" onSubmit={handleSubmit} noValidate>
        <div className="checkout-main">
          {/* Step 2 – Delivery address */}
          <section className="panel">
            <h2>Delivery address</h2>
            <div className="form-grid">
              <FormField id="name" label="Full name" error={errors.name}>
                <input id="name" name="name" value={form.name} onChange={handleChange} autoComplete="name" placeholder="e.g. Priya Kumar" />
              </FormField>

              <FormField id="mobile" label="Mobile number" error={errors.mobile}>
                <input id="mobile" name="mobile" type="tel" inputMode="numeric" value={form.mobile} onChange={handleChange} autoComplete="tel-national" placeholder="10-digit number" />
              </FormField>

              <FormField id="house" label="House / flat number" error={errors.house}>
                <input id="house" name="house" value={form.house} onChange={handleChange} placeholder="e.g. 12B" />
              </FormField>

              <FormField id="street" label="Street / area" error={errors.street}>
                <input id="street" name="street" value={form.street} onChange={handleChange} autoComplete="address-line1" placeholder="e.g. Gandhi Road" />
              </FormField>

              <FormField id="city" label="City" error={errors.city}>
                <input id="city" name="city" value={form.city} onChange={handleChange} autoComplete="address-level2" placeholder="e.g. Chennai" />
              </FormField>

              <FormField id="state" label="State" error={errors.state}>
                <select id="state" name="state" value={form.state} onChange={handleChange}>
                  <option value="">Choose a state</option>
                  {indianStates.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </FormField>

              <FormField id="pincode" label="PIN code" error={errors.pincode}>
                <input id="pincode" name="pincode" inputMode="numeric" value={form.pincode} onChange={handleChange} autoComplete="postal-code" placeholder="6 digits" />
              </FormField>
            </div>
          </section>

          {/* Step 4 – Payment */}
          <section className="panel">
            <h2>Payment method</h2>
            <label className={paymentMethod === "cod" ? "pay-option selected" : "pay-option"}>
              <input type="radio" name="payment" value="cod" checked={paymentMethod === "cod"} onChange={(e) => setPaymentMethod(e.target.value)} />
              <span>
                <strong>Cash on Delivery</strong>
                <span className="muted">Pay in cash when your order arrives.</span>
              </span>
            </label>
            <p className="muted small">Online payment options are not available in this demo store.</p>
          </section>
        </div>

        {/* Step 3 – Order summary */}
        <aside className="summary">
          <h2>Order summary</h2>
          <ul className="summary-items">
            {cartItems.map((item) => (
              <li key={item.id}>
                <img src={item.image} alt="" />
                <span className="summary-item-name">
                  {item.title}
                  <span className="muted">Qty: {item.quantity}</span>
                </span>
                <span>{formatPrice(item.price * item.quantity)}</span>
              </li>
            ))}
          </ul>
          <div className="summary-row">
            <span>Subtotal ({cartCount} items)</span>
            <span>{formatPrice(cartTotal)}</span>
          </div>
          <div className="summary-row">
            <span>Delivery</span>
            <span>{SHIPPING_FEE === 0 ? "Free" : formatPrice(SHIPPING_FEE)}</span>
          </div>
          <div className="summary-row summary-total">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>

          {/* Step 5 – Place order */}
          <button type="submit" className="btn btn-primary btn-block" disabled={placing}>
            {placing ? "Placing order…" : `Place order (${formatPrice(total)})`}
          </button>
        </aside>
      </form>
    </>
  );
}

export default Checkout;
