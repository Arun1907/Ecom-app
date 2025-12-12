import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeWishlist } from "../../redux/wishlistSlice";
import { addToCart } from "../../redux/cartSlice";
import { toPaise, formatPrice } from "../../utils/priceUtils";
import "./Wishlist.css";

const Wishlist = () => {
  const wishlist = useSelector((s) => s.wishlist.items || []);
  const dispatch = useDispatch();

  if (!wishlist.length) {
    return (
      <div className="wishlist-empty">
        <h2>Your wishlist is empty</h2>
        <p>Browse products and tap the heart to save favorites.</p>
      </div>
    );
  }

  return (
    <div className="wishlist-container">
      <h2 className="wish-heading">Your Wishlist</h2>

      <div className="wish-grid">
        {wishlist.map((p) => {
          const unitPaise = toPaise(p.price);
          const discount = p.discountPercentage || 0;
          const discountedPaise = Math.round((unitPaise * (100 - discount)) / 100);
          const rating = typeof p.rating === "number" ? p.rating : p.rating?.rate || 0;

          return (
            <article className="wish-card pcard-like" key={p.id}>
              <div className="wish-media">
                <img src={p.images?.[0] || p.image} alt={p.title} />
                {discount > 0 && <div className="wish-badge">-{discount}%</div>}
              </div>

              <div className="wish-body">
                <h3 className="wish-title">{p.title}</h3>

                <div className="wish-meta">
                  <div className="wish-price">
                    <span className="wish-new">{formatPrice(discountedPaise)}</span>
                    {discount > 0 && <span className="wish-old">{formatPrice(unitPaise)}</span>}
                  </div>

                  <div className="wish-rating">
                    {rating.toFixed(1)} ★
                  </div>
                </div>

                {p.colors?.length > 0 && (
                  <div className="wish-colors">
                    {p.colors.slice(0, 4).map((c, i) => (
                      <span key={i} className="swatch" title={c} style={{ background: swatchColor(c) }} />
                    ))}
                  </div>
                )}

                <p className="wish-desc">{p.description?.slice(0, 80)}{p.description && p.description.length > 80 ? '…' : ''}</p>

                <div className="wish-actions">
                  <button
                    className="btn-primary"
                    onClick={() => dispatch(addToCart({ ...p, price: discountedPaise }))}
                  >
                    Add to Cart
                  </button>

                  <button
                    className="btn-remove"
                    onClick={() => dispatch(removeWishlist(p.id))}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};

function swatchColor(name) {
  if (!name) return "#ccc";
  const n = name.toLowerCase();
  if (n.includes("black")) return "#111";
  if (n.includes("white")) return "#fff";
  if (n.includes("blue")) return "#2563eb";
  if (n.includes("navy")) return "#1e3a8a";
  if (n.includes("beige")) return "#d6cdb3";
  if (n.includes("tan")) return "#d2a679";
  if (n.includes("olive")) return "#6b8e23";
  if (n.includes("red")) return "#ef4444";
  if (n.includes("green")) return "#16a34a";
  if (n.includes("grey") || n.includes("gray")) return "#9ca3af";
  return "#c7c7c7";
}

export default Wishlist;
