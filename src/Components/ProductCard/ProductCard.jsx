import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../../redux/cartSlice";
import { toggleWishlist } from "../../redux/wishlistSlice";
import { toPaise, formatPrice } from "../../utils/priceUtils";
import Toast from "../Toast/Toast";
import "./ProductCard.css";

const ProductCard = ({ product, onClick }) => {
  const dispatch = useDispatch();
  const wishlist = useSelector((s) => s.wishlist.items || []);
  const isWish = !!wishlist.find((i) => i.id === product.id);

  const unitPaise = toPaise(product.price);
  const discount = product.discountPercentage || 0;
  const discountedPaise = Math.round((unitPaise * (100 - discount)) / 100);
  const [showToast, setShowToast] = useState(null); 

  function handleAdd(e) {
    e.stopPropagation();
    dispatch(addToCart({ ...product, price: discountedPaise }));
    setShowToast({ msg: "Added to cart" });
    setTimeout(() => setShowToast(null), 1800);
  }

  function handleToggleWish(e) {
    e.stopPropagation();
    dispatch(toggleWishlist(product)); 
    setShowToast({ msg: isWish ? "Removed from wishlist" : "Added to wishlist" });
    setTimeout(() => setShowToast(null), 1600);
  }

  return (
    <>
      <article className="pcard" onClick={onClick} aria-label={product.title}>
        <div className="pcard-media">
          <img src={product.images?.[0] || product.image} alt={product.title} />
          {discount > 0 && <div className="pcard-badge">-{discount}%</div>}
         
          <button
            className={`pcard-heart ${isWish ? "wish-active" : ""}`}
            onClick={handleToggleWish}
            aria-pressed={isWish}
            title={isWish ? "Remove from wishlist" : "Add to wishlist"}
          >
            ♡
          </button>
        </div>

        <div className="pcard-body">
          <h4 className="pcard-title">{product.title}</h4>

          <div className="pcard-meta">
            <div className="pcard-price">
              <span className="pcard-current">{formatPrice(discountedPaise)}</span>
              {discount > 0 && <span className="pcard-old">{formatPrice(unitPaise)}</span>}
            </div>

            <div className="pcard-rating">
              {(typeof product.rating === "number"
                ? product.rating
                : product.rating?.rate || 0
              ).toFixed(1)}{" "}
              ★
            </div>
          </div>

          {product.colors?.length > 0 && (
            <div className="pcard-colors" aria-hidden>
              {product.colors.slice(0, 4).map((c, idx) => (
                <span key={idx} className="swatch" title={c} style={{ background: swatchColor(c) }} />
              ))}
            </div>
          )}

          <p className="pcard-desc">
            {product.description?.slice(0, 84)}
            {product.description && product.description.length > 84 ? "…" : ""}
          </p>

          <div className="pcard-actions">
            <button className="btn-primary" onClick={handleAdd}>
              Add to cart
            </button>
            <button
              className="btn-ghost"
              onClick={(e) => {
                e.stopPropagation();
                onClick?.();
              }}
            >
              View
            </button>
          </div>
        </div>
      </article>

      {showToast && <Toast message={showToast.msg} onClose={() => setShowToast(null)} />}
    </>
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

export default ProductCard;
