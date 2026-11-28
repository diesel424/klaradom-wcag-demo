export function CheckoutCard() {
  return (
    <div className="checkout-card">
      <img src="/product-shoe.jpg" />
      <button onClick={() => {}}>
        <svg viewBox="0 0 24 24" width="20" height="20"><path d="M6 6l12 12M6 18L18 6" /></svg>
      </button>
      <input type="email" placeholder="Work email" />
      <button style={{ backgroundColor: "#94A3B8", color: "#FFFFFF" }}>
        Complete Order
      </button>
    </div>
  );
}
