export function CheckoutCard() {
  return (
    <main id="main-content" className="checkout-card">
      <img src="/product-shoe.jpg" alt="Running shoe product preview" />
      <button type="button" aria-label="Close checkout dialog" onClick={() => {}}>
        <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20"><path d="M6 6l12 12M6 18L18 6" /></svg>
      </button>
      <label htmlFor="checkout-email">Work email</label>
      <input id="checkout-email" type="email" autoComplete="email" placeholder="Work email" />
      <button type="submit" style={{ backgroundColor: "#475569", color: "#FFFFFF" }}>
        Complete Order
      </button>
    </main>
  );
}
