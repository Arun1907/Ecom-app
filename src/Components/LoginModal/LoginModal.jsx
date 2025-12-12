import { useEffect, useRef, useState } from "react";
import "./loginModal.css";

export default function LoginModal({ onClose, onLogin }) {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [remember, setRemember] = useState(true);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });
  const [errors, setErrors] = useState({});
  const firstInputRef = useRef(null);
  const overlayRef = useRef(null);

  useEffect(() => {
    firstInputRef.current?.focus();

    function onKey(e) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  useEffect(() => {
    function trap(e) {
      if (!overlayRef.current) return;
      const focusables = overlayRef.current.querySelectorAll("button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])");
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.key === "Tab") {
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }
    document.addEventListener("keydown", trap);
    return () => document.removeEventListener("keydown", trap);
  }, []);

  function validate() {
    const errs = {};
    if (!isLogin && form.name.trim().length < 2) errs.name = "Enter full name (min 2 chars)";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = "Enter a valid email";
    if (form.password.length < 6) errs.password = "Password must be at least 6 characters";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      const userObj = { name: isLogin ? (form.email.split("@")[0]) : form.name, email: form.email };
    
      if (remember) localStorage.setItem("demo_user", JSON.stringify(userObj));
      onLogin(userObj, remember);
    }, 1100);
  }

  function handleOverlayClick(e) {
    if (e.target === overlayRef.current) onClose();
  }

  return (
    <div className="modal-overlay" ref={overlayRef} onMouseDown={handleOverlayClick} role="dialog" aria-modal="true">
      <div className={`modal-box ${isLogin ? "mode-login" : "mode-register"}`} onMouseDown={(e)=>e.stopPropagation()}>
        <div className="modal-header">
          <h3>{isLogin ? "Welcome back" : "Create your account"}</h3>
          <button className="close-login-btn" onClick={onClose} aria-label="Close">✕</button>
        </div>

        <div className="modal-sub">Sign in to access your cart, track orders and enjoy a faster checkout.</div>

        <form className="form" onSubmit={handleSubmit} noValidate>
          {!isLogin && (
            <div className="field">
              <label>Name</label>
              <input
                ref={firstInputRef}
                type="text"
                placeholder="Full name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                aria-invalid={!!errors.name}
              />
              {errors.name && <div className="error">{errors.name}</div>}
            </div>
          )}

          <div className="field">
            <label>Email</label>
            <input
              ref={isLogin ? firstInputRef : null}
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              aria-invalid={!!errors.email}
            />
            {errors.email && <div className="error">{errors.email}</div>}
          </div>

          <div className="field">
            <label>Password</label>
            <input
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              aria-invalid={!!errors.password}
            />
            {errors.password && <div className="error">{errors.password}</div>}
          </div>

          <div className="row-between">
            <label className="remember">
              <input type="checkbox" checked={remember} onChange={(e)=>setRemember(e.target.checked)} />
              Remember me
            </label>

            <button type="button" className="linkish" onClick={()=> alert('Demo: reset password flow')}>
              Forgot?
            </button>
          </div>

          <button className="submit-btn" type="submit" disabled={loading}>
            {loading ? "Please wait…" : (isLogin ? "Login" : "Create account")}
          </button>

          <div className="or-row"><span>or</span></div>

          <div className="socials">
            <button type="button" className="social google" onClick={()=> alert('social login')}>
              Continue with Google
            </button>
            <button type="button" className="social apple" onClick={()=> alert('social login')}>
              Continue with Apple
            </button>
          </div>
        </form>

        <div className="toggle-area">
          {isLogin ? (
            <>
              <span>Don't have an account?</span>
              <button className="toggle-link" onClick={()=> { setIsLogin(false); setErrors({}); }}>
                Register
              </button>
            </>
          ) : (
            <>
              <span>Already have an account?</span>
              <button className="toggle-link" onClick={()=> { setIsLogin(true); setErrors({}); }}>
                Login
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
