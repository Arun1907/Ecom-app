import { useEffect } from "react";
import "./toast.css";

const Toast = ({ message, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 1800); 

    return () => clearTimeout(timer);
  }, [onClose]);

  return <div className="toast-box">{message}</div>;
};

export default Toast;
