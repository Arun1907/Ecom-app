import { useDispatch } from "react-redux";
import { addToCart, removeFromCart } from "../../redux/cartSlice";
import { toPaise, formatPrice } from "../../utils/priceUtils";
import "./CartItems.css";

const CartItems = ({ item }) => {
  const dispatch = useDispatch();

  const qty = Number(item.quantity ?? item.qty ?? 1);
  const pricePaise = toPaise(item.price); 

  return (
    <div className="cart-item">
      <img src={item.image} alt={item.title} />
      <div className="details">
        <h3>{item.title}</h3>

        <p>
          <small>{formatPrice(pricePaise)} each</small>
          <br />
          <strong>{formatPrice(pricePaise * qty)}</strong> ({qty} × {formatPrice(pricePaise)})
        </p>

        <div className="quantity-controls">
          <button onClick={() => dispatch(removeFromCart(item.id))}>-</button>
          <span>{qty}</span>
          <button onClick={() => dispatch(addToCart(item))}>+</button>
        </div>
      </div>
    </div>
  );
};

export default CartItems;
