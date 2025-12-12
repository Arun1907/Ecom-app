import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { FaShoppingCart, FaUserCircle, FaHeart } from "react-icons/fa";
import { useEffect, useState } from "react";
import LoginModal from "../LoginModal/LoginModal";
import "./navbar.css";

const Navbar = () => {
  const cartItems = useSelector((state) => state.cart.items || []);
  const wishlistItems = useSelector((state) => state.wishlist.items || []);
  const [isModalOpen, setModalOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [isMenuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const raw = localStorage.getItem("demo_user");
    if (raw) {
      try {
        setUser(JSON.parse(raw));
      } catch {}
    }
  }, []);

  function handleLoginSuccess(userObj, remember) {
    setUser(userObj);
    if (remember) localStorage.setItem("demo_user", JSON.stringify(userObj));
    setModalOpen(false);
  }

  function handleLogout() {
    setUser(null);
    localStorage.removeItem("demo_user");
  }

  return (
    <>
      <nav className="navbar">
        <Link to="/" className="logo">
          FashionStore
        </Link>

        <div className="nav-right">
        <Link to="/wishlist" className="wishlist" aria-label="Wishlist">
          <FaHeart className="wish-icon" />
          {wishlistItems.length > 0 && <span className="wish-count">{wishlistItems.length}</span>}
        </Link>
          <Link to="/cart" className="cart" aria-label="Cart">
            <FaShoppingCart className="cart-icon" />
            <span className="cart-text">Cart</span>
            {cartItems.length > 0 && (
              <span className="cart-count">{cartItems.length}</span>
            )}
          </Link>

          {!user ? (
            <button className="login-btn" onClick={() => setModalOpen(true)}>
              Login
            </button>
          ) : (
            <div className="user-menu">
              <button
                className="avatar-btn"
                title={user.name || user.email}
                onClick={() => setMenuOpen(!isMenuOpen)} 
              >
                <FaUserCircle className="avatar-icon" />
                <span className="user-name">
                  {user.name?.split(" ")[0] || user.email.split("@")[0]}
                </span>
              </button>

              {isMenuOpen && ( 
                <div className="user-dropdown">
                  <div className="user-info">
                    <strong>{user.name || user.email}</strong>
                    <div className="muted">{user.email}</div>
                  </div>
                  <button className="logout-btn" onClick={handleLogout}>
                    Logout
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </nav>

      {isModalOpen && (
        <LoginModal
          onClose={() => setModalOpen(false)}
          onLogin={(userObj, remember) => handleLoginSuccess(userObj, remember)}
        />
      )}
    </>
  );
};

export default Navbar;
