import { useLocation, useNavigate } from "react-router-dom";
import "./OrderSuccess.css";

const OrderSuccess = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const order = location.state?.order;

  if (!order) {
    return (
      <div className="success-container">
        <h2>No order details found!</h2>
        <button onClick={() => navigate("/products")}>
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="success-container">
      <div className="success-card">

        <div className="success-icon">✓</div>

        <h1>Order Placed Successfully!</h1>

        <p className="success-message">
          Thank you for shopping with LuxeNest.
          Your order has been confirmed.
        </p>

        <div className="order-details">
          <p>
            <strong>Order ID:</strong> #{order.id}
          </p>

          <p>
            <strong>Order Date:</strong> {order.date}
          </p>

          <p>
            <strong>Total Amount:</strong> ₹{order.total}
          </p>

          <p>
            <strong>Payment:</strong> {order.paymentMethod}
          </p>

          <p>
            <strong>Status:</strong> {order.status}
          </p>
        </div>

        <div className="success-buttons">
          <button onClick={() => navigate("/user")}>
            View My Orders
          </button>

          <button
            className="continue-btn"
            onClick={() => navigate("/products")}
          >
            Continue Shopping
          </button>
        </div>

      </div>
    </div>
  );
};

export default OrderSuccess;