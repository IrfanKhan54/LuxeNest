
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import "./OrderDetails.css";

const OrderDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const user = JSON.parse(
          localStorage.getItem("loggedInUser") || "null"
        );

        if (!user) {
          navigate("/user-login");
          return;
        }

        const response = await axios.get(
          `http://localhost:4000/orders/${id}`
        );

        // Only allow the logged-in user to view their order
        if (String(response.data.userId) !== String(user.id)) {
          toast.error("Order not found.");
          navigate("/user");
          return;
        }

        setOrder(response.data);
      } catch (error) {
        console.error("Order Details Error:", error);
        toast.error("Unable to load order details.");
        navigate("/user");
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [id, navigate]);

  if (loading) {
    return <div className="order-details-message">Loading order...</div>;
  }

  if (!order) {
    return <div className="order-details-message">Order not found.</div>;
  }

  return (
    <div className="order-details-page">

      <header className="details-header">
        <h2>LuxeNest</h2>
        <button onClick={() => navigate("/user")}>
          ← Back to Dashboard
        </button>
      </header>

      <div className="details-container">

        <div className="details-title">
          <h1>Order Details</h1>
          <p>Order #{order.id}</p>
        </div>

        <div className="details-status">
          <h3>Order Status</h3>
          <span>{order.status || "Pending"}</span>
        </div>

        <div className="details-grid">

          <div className="details-card">
            <h3>Delivery Information</h3>
            <p><strong>Name:</strong> {order.customer?.name}</p>
            <p><strong>Contact:</strong> {order.customer?.contact}</p>
            <p><strong>Address:</strong> {order.customer?.address}</p>
            <p><strong>City:</strong> {order.customer?.city}</p>
            <p><strong>PIN Code:</strong> {order.customer?.pincode}</p>
          </div>

          <div className="details-card">
            <h3>Order Information</h3>
            <p><strong>Order ID:</strong> #{order.id}</p>
            <p><strong>Date:</strong> {order.date}</p>
            <p><strong>Payment:</strong> {order.paymentMethod}</p>
            <p><strong>Items:</strong> {order.items?.length || 0}</p>
          </div>

        </div>

        <div className="details-card purchased-items">
          <h2>Purchased Products</h2>

          {order.items?.map((item, index) => (
            <div className="details-product" key={index}>
              <img src={item.image} alt={item.title} />

              <div className="details-product-info">
                <h4>{item.title}</h4>
                <p>Quantity: {item.quantity}</p>
                <p>Price: ₹{Number(item.price).toFixed(2)}</p>
              </div>

              <strong>
                ₹{(Number(item.price) * Number(item.quantity)).toFixed(2)}
              </strong>
            </div>
          ))}
        </div>

        <div className="details-card details-total">
          <h3>Payment Summary</h3>

          <p>
            <span>Subtotal</span>
            <strong>₹{Number(order.subtotal).toFixed(2)}</strong>
          </p>

          <p>
            <span>Delivery</span>
            <strong>₹{Number(order.delivery).toFixed(2)}</strong>
          </p>

          <div className="details-grand-total">
            <span>Grand Total</span>
            <h2>₹{Number(order.total).toFixed(2)}</h2>
          </div>
        </div>

      </div>
    </div>
  );
};

export default OrderDetails;
