// Small progress indicator: Cart → Delivery & payment → Confirmation
const STEPS = ["Cart", "Delivery & payment", "Confirmation"];

function CheckoutSteps({ current }) {
  return (
    <ol className="steps" aria-label="Checkout progress">
      {STEPS.map((step, index) => {
        const status = index < current ? "done" : index === current ? "current" : "";
        return (
          <li key={step} className={`step ${status}`} aria-current={index === current ? "step" : undefined}>
            <span className="step-dot">{index < current ? "✓" : index + 1}</span>
            <span className="step-label">{step}</span>
          </li>
        );
      })}
    </ol>
  );
}

export default CheckoutSteps;
