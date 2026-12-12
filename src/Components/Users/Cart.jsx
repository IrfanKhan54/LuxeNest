
import { useState, } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "./Cart.css";

const Cart = () => {
  const navigate = useNavigate();

  const [cart, setCart] = useState(() =>
    JSON.parse(localStorage.getItem("cart") || "[]")
  );

  const updateCart = (updatedCart) => {
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const increaseQuantity = (id) => {
    const updatedCart = cart.map((item) =>
      String(item.id) === String(id)
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );

    updateCart(updatedCart);
  };

  const decreaseQuantity = (id) => {
    const updatedCart = cart.map((item) =>
      String(item.id) === String(id)
        ? { ...item, quantity: Math.max(1, item.quantity - 1) }
        : item
    );

    updateCart(updatedCart);
  };

  const removeItem = (id) => {
    const updatedCart = cart.filter(
      (item) => String(item.id) !== String(id)
    );

    updateCart(updatedCart);
    toast.success("Product removed from cart!");
  };

  const subtotal = cart.reduce(
    (total, item) =>
      total + Number(item.price) * item.quantity,
    0
  );

  const delivery = cart.length > 0 ? 50 : 0;
  const grandTotal = subtotal + delivery;

  return (
    <div className="cart-page">

      {/* HEADER */}
      <header className="cart-header">
        <h2>LuxeNest</h2>

        <button onClick={() => navigate("/products")}>
          ← Continue Shopping
        </button>
      </header>

      <div className="cart-container">

        <div className="cart-title">
          <h1>Shopping Cart</h1>
          <p>
            You have {cart.reduce((sum, item) => sum + item.quantity, 0)} 
            items in your cart.
          </p>
        </div>

        {cart.length === 0 ? (

          <div className="empty-cart">
            <div>🛒</div>
            <h2>Your Cart is Empty</h2>
            <p>Looks like you haven't added anything yet.</p>

            <button onClick={() => navigate("/products")}>
              Explore Products
            </button>
          </div>

        ) : (

          <div className="cart-layout">

            {/* CART ITEMS */}
            <div className="cart-items">

              {cart.map((item) => (
                <div className="cart-item" key={item.id}>

                  <div className="cart-product-image">
                    <img src={item.image} alt={item.title} />
                  </div>

                  <div className="cart-product-details">
                    <h3>{item.title}</h3>

                    <p className="cart-category">
                      {item.category}
                    </p>

                    <h3 className="cart-price">
                      ₹{Number(item.price).toFixed(2)}
                    </h3>

                    <div className="quantity-controls">
                      <button
                        onClick={() => decreaseQuantity(item.id)}
                      >
                        −
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        onClick={() => increaseQuantity(item.id)}
                      >
                        +
                      </button>
                    </div>

                    <button
                      className="remove-cart-item"
                      onClick={() => removeItem(item.id)}
                    >
                      Remove
                    </button>
                  </div>

                  <div className="cart-item-total">
                    ₹{(
                      Number(item.price) * item.quantity
                    ).toFixed(2)}
                  </div>

                </div>
              ))}

            </div>

            {/* ORDER SUMMARY */}
            <div className="cart-summary">

              <h2>Order Summary</h2>

              <div className="summary-row">
                <span>Subtotal</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>

              <div className="summary-row">
                <span>Delivery Charges</span>
                <span>₹{delivery.toFixed(2)}</span>
              </div>

              <div className="summary-divider"></div>

              <div className="summary-total">
                <span>Grand Total</span>
                <h2>₹{grandTotal.toFixed(2)}</h2>
              </div>

              <button
                className="checkout-btn"
                onClick={() => navigate("/checkout")}
              >
                Proceed to Checkout →
              </button>

              <p className="secure-message">
                🔒 Secure checkout experience
              </p>

            </div>

          </div>

        )}

      </div>
    </div>
  );
};

export default Cart;
