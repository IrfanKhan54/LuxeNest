
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import "./Checkout.css";

const ORDERS_API = "http://localhost:4000/orders";

const Checkout = () => {
  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("loggedInUser") || "null"
  );

  const cart = JSON.parse(
    localStorage.getItem("cart") || "[]"
  );

  const [name, setName] = useState(user?.username || "");
  const [contact, setContact] = useState(user?.contact || "");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState(user?.place || "");
  const [pincode, setPincode] = useState("");
  const [loading, setLoading] = useState(false);

  // Calculate subtotal
  const subtotal = cart.reduce(
    (total, item) =>
      total + Number(item.price) * Number(item.quantity),
    0
  );

  const delivery = cart.length > 0 ? 50 : 0;
  const grandTotal = subtotal + delivery;

  // Place Order Function
  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    if (!user) {
      toast.error("Please login first.");
      navigate("/user-login");
      return;
    }

    if (cart.length === 0) {
      toast.error("Your cart is empty.");
      navigate("/products");
      return;
    }

    if (
      !name.trim() ||
      !contact.trim() ||
      !address.trim() ||
      !city.trim() ||
      !pincode.trim()
    ) {
      toast.error("Please fill all delivery details.");
      return;
    }

    if (!/^[0-9]{10}$/.test(contact)) {
      toast.error("Enter a valid 10-digit contact number.");
      return;
    }

    if (!/^[0-9]{6}$/.test(pincode)) {
      toast.error("Enter a valid 6-digit PIN code.");
      return;
    }

    const order = {
      userId: user.id,

      customer: {
        name,
        contact,
        address,
        city,
        pincode
      },

      date: new Date().toISOString().split("T")[0],

      items: cart.map((item) => ({
        productId: item.id,
        title: item.title,
        price: Number(item.price),
        quantity: Number(item.quantity),
        image: item.image
      })),

      subtotal: Number(subtotal.toFixed(2)),
      delivery: delivery,
      total: Number(grandTotal.toFixed(2)),

      paymentMethod: "Cash on Delivery",
      status: "Order Placed"
    };

    try {
      setLoading(true);

      // Save order in JSON Server
      const response = await axios.post(
        ORDERS_API,
        order
      );

      // Clear cart
      localStorage.removeItem("cart");

      toast.success("Your order has been placed successfully!");

      // Navigate to Order Success Page
      navigate("/order-success", {
        state: {
          order: response.data
        }
      });

    } catch (error) {
      console.error("Order Error:", error);

      toast.error(
        "Unable to place your order. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  // Login Check
  if (!user) {
    return (
      <div className="checkout-message">
        <h2>Please Login First</h2>

        <button onClick={() => navigate("/user-login")}>
          Go to Login
        </button>
      </div>
    );
  }

  // Cart Check
  if (cart.length === 0) {
    return (
      <div className="checkout-message">
        <h2>Your Cart is Empty</h2>

        <button onClick={() => navigate("/products")}>
          Explore Products
        </button>
      </div>
    );
  }

  return (
    <div className="checkout-page">

      {/* HEADER */}
      <header className="checkout-header">
        <h2>LuxeNest</h2>

        <button onClick={() => navigate("/cart")}>
          ← Back to Cart
        </button>
      </header>

      <div className="checkout-container">

        {/* HEADING */}
        <div className="checkout-heading">
          <h1>Checkout</h1>

          <p>
            Complete your delivery details to place your order.
          </p>
        </div>

        <form onSubmit={handlePlaceOrder}>

          <div className="checkout-layout">

            {/* DELIVERY FORM */}
            <div className="checkout-form">

              <h2>Delivery Information</h2>

              <div className="checkout-field">
                <label>Full Name</label>

                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div className="checkout-field">
                <label>Contact Number</label>

                <input
                  type="tel"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="10-digit mobile number"
                  maxLength="10"
                  required
                />
              </div>

              <div className="checkout-field">
                <label>Delivery Address</label>

                <textarea
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House number, street, area..."
                  rows="4"
                  required
                />
              </div>

              <div className="checkout-two-columns">

                <div className="checkout-field">
                  <label>City</label>

                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Enter city"
                    required
                  />
                </div>

                <div className="checkout-field">
                  <label>PIN Code</label>

                  <input
                    type="text"
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    placeholder="6-digit PIN"
                    maxLength="6"
                    required
                  />
                </div>

              </div>

              {/* PAYMENT METHOD */}
              <div className="payment-method">

                <h3>Payment Method</h3>

                <label>
                  <input
                    type="radio"
                    checked
                    readOnly
                  />

                  Cash on Delivery (Demo)
                </label>

                <p>
                  This is a demonstration checkout.
                  No actual payment will be collected.
                </p>

              </div>

            </div>

            {/* ORDER SUMMARY */}
            <div className="checkout-summary">

              <h2>Order Summary</h2>

              {cart.map((item) => (
                <div
                  className="checkout-product"
                  key={item.id}
                >

                  <img
                    src={item.image}
                    alt={item.title}
                  />

                  <div>
                    <h4>{item.title}</h4>

                    <p>
                      Quantity: {item.quantity}
                    </p>

                    <strong>
                      ₹
                      {(
                        Number(item.price) *
                        Number(item.quantity)
                      ).toFixed(2)}
                    </strong>
                  </div>

                </div>
              ))}

              <div className="checkout-price-row">
                <span>Subtotal</span>

                <span>
                  ₹{subtotal.toFixed(2)}
                </span>
              </div>

              <div className="checkout-price-row">
                <span>Delivery</span>

                <span>
                  ₹{delivery}
                </span>
              </div>

              <div className="checkout-grand-total">
                <span>Grand Total</span>

                <h2>
                  ₹{grandTotal.toFixed(2)}
                </h2>
              </div>

              {/* PLACE ORDER BUTTON */}
              <button
                type="submit"
                className="place-order-btn"
                disabled={loading}
              >
                {loading
                  ? "Placing Order..."
                  : "Place Order"}
              </button>

            </div>

          </div>

        </form>

      </div>
    </div>
  );
};

export default Checkout;
