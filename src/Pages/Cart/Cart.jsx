import { useSelector, useDispatch } from "react-redux";
import { useState, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import CartItems from "../../Components/CartItems/CartItems";
import { toPaise, formatPrice } from "../../utils/priceUtils";
import "./Cart.css";

const Cart = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cartItems = useSelector((state) => state.cart.items || []);
  const getQty = (item) => Number(item.quantity ?? item.qty ?? 1);
  const getPricePaise = (item) => toPaise(item.price);

  const [shipping, setShipping] = useState("standard");
  const [discountCode, setDiscountCode] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState(null);

  const DISCOUNT_RULES = {
    SAVE10: { type: "percent", value: 10 },
    FLAT50: { type: "flat", value: 5000 },
  };

  const TAX_RATE = 0.18;
  const SHIPPING_COSTS = {
    standard: 500,
    express: 1500,
  };

  const { subtotal, tax, shippingCost, discountAmount, total } = useMemo(() => {
    const subtotal = cartItems.reduce((s, it) => {
      const pricePaise = getPricePaise(it);
      const qty = getQty(it);
      return s + pricePaise * qty;
    }, 0);

    const shippingCost = SHIPPING_COSTS[shipping] ?? 0;

    const tax = Math.round(subtotal * TAX_RATE);

    let discountAmount = 0;
    if (appliedDiscount) {
      const rule = appliedDiscount;
      if (rule.type === "percent") {
        discountAmount = Math.round((subtotal * rule.value) / 100);
      } else if (rule.type === "flat") {
        discountAmount = rule.value;
      }
      if (discountAmount > subtotal) discountAmount = subtotal;
    }

    const total = Math.max(0, subtotal + tax + shippingCost - discountAmount);
    return { subtotal, tax, shippingCost, discountAmount, total };
  }, [cartItems, shipping, appliedDiscount]);

  function handleApplyDiscount(e) {
    e.preventDefault();
    const code = (discountCode || "").trim().toUpperCase();
    if (!code) return alert("Enter a discount code (e.g. SAVE10 or FLAT50).");
    const rule = DISCOUNT_RULES[code];
    if (!rule) return alert("Invalid or expired discount code.");
    setAppliedDiscount(rule);
    alert(`Discount ${code} applied.`);
  }

  function handleClearDiscount() {
    setAppliedDiscount(null);
    setDiscountCode("");
  }

  function handleCheckout() {
    if (cartItems.length === 0) {
      return alert("Your cart is empty.");
    }

    const confirmed = window.confirm(
      `Proceed to checkout?\n\nTotal: ${formatPrice(total)}`
    );
    if (!confirmed) return;

    try {
      dispatch({ type: "cart/clear" });
    } catch (e) {}

    alert("Payment simulated — order placed successfully!");
    navigate("/");
  }

  return (
    <div className="cart-container">
      <h2>Your Shopping Cart</h2>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <p>Your cart is empty.</p>
          <Link to="/" className="continue-btn">
            Continue shopping
          </Link>
        </div>
      ) : (
        <div className="cart-grid">
          <div className="cart-items">
            {cartItems.map((item) => (
              <CartItems key={item.id} item={item} />
            ))}
          </div>

          <aside className="cart-summary" aria-label="Order summary">
            <h3>Order Summary</h3>

            <div className="summary-row">
              <span>Subtotal</span>
              <strong>{formatPrice(subtotal)}</strong>
            </div>

            <div className="summary-row">
              <span>Tax (18%)</span>
              <strong>{formatPrice(tax)}</strong>
            </div>

            <div className="summary-row shipping-row">
              <span>Shipping</span>
              <select
                value={shipping}
                onChange={(e) => setShipping(e.target.value)}
              >
                <option value="standard">
                  Standard — {formatPrice(SHIPPING_COSTS.standard)}
                </option>
                <option value="express">
                  Express — {formatPrice(SHIPPING_COSTS.express)}
                </option>
              </select>
            </div>

            <form className="discount-form" onSubmit={handleApplyDiscount}>
              <label>Discount code</label>
              <div className="discount-row">
                <input
                  placeholder="e.g. SAVE10"
                  value={discountCode}
                  onChange={(e) => setDiscountCode(e.target.value)}
                />
                <button type="submit" className="apply-btn">
                  Apply
                </button>
              </div>

              {appliedDiscount && (
                <div className="applied">
                  <small>
                    Applied:{" "}
                    {appliedDiscount.type === "percent"
                      ? `${appliedDiscount.value}% off`
                      : `${formatPrice(appliedDiscount.value)} off`}
                  </small>
                  <button
                    type="button"
                    className="clear-discount"
                    onClick={handleClearDiscount}
                  >
                    Remove
                  </button>
                </div>
              )}
            </form>

            <hr />

            <div className="summary-row total-row">
              <span>Total</span>
              <strong>{formatPrice(total)}</strong>
            </div>

            <button
              className="checkout-btn"
              onClick={handleCheckout}
              disabled={cartItems.length === 0}
            >
              Checkout — {formatPrice(total)}
            </button>

            <p className="secure-note">Secure checkout • Demo mode</p>
          </aside>
        </div>
      )}
    </div>
  );
};

export default Cart;
