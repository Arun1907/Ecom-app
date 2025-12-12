import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../../redux/cartSlice";
import { FaStar, FaTimes } from "react-icons/fa";
import Toast from "../Toast/Toast";
import "./ProductModal.css";

const ProductModal = ({ product, onClose }) => {
  const dispatch = useDispatch();
  const [showToast, setShowToast] = useState(false);

  if (!product) return null;

  const rating =
    typeof product.rating === "number"
      ? product.rating
      : product.rating?.rate || 0;

  function handleAddToCart() {
    dispatch(addToCart(product));    
    setShowToast(true);              

    setTimeout(() => {
      setShowToast(false);
    }, 2000);
  }

  return (
    <div className="pm-overlay" onClick={onClose}>
      <div className="pm-content" onClick={(e) => e.stopPropagation()}>
        
        <button className="pm-close" onClick={onClose}>
          <FaTimes />
        </button>

        <div className="pm-image-box">
          <img
            src={product.images?.[0] || product.image}
            alt={product.title}
            className="pm-main-img"
          />
        </div>

        <div className="pm-details">
          <h2 className="pm-title">{product.title}</h2>

          <p className="pm-category">{product.category}</p>

          <div className="pm-rating">
            {[...Array(5)].map((_, i) => (
              <FaStar key={i} color={i + 1 <= rating ? "#fbbf24" : "#e5e7eb"} />
            ))}
            <span>{rating.toFixed(1)}</span>
          </div>

          <div className="pm-price">
            <span className="pm-new">₹{product.price}</span>
          </div>

          <p className="pm-desc">{product.description?.slice(0, 150)}...</p>

          <button className="pm-add" onClick={handleAddToCart}>
            Add to Cart
          </button>
        </div>
      </div>

      {showToast && (
        <Toast
          message="Added to cart successfully!"
          onClose={() => setShowToast(false)}
        />
      )}
    </div>
  );
};

export default ProductModal;
