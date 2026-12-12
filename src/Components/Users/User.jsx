import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";
import "./User.css";

const User = () => {
  const navigate = useNavigate();

  const [activePage, setActivePage] = useState("Home");
  const [orders, setOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(false);

  const user = JSON.parse(localStorage.getItem("loggedInUser"));

  useEffect(() => {
    if (!user) {
      navigate("/user-login");
    }
  }, []);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoadingOrders(true);

        const response = await axios.get(
          `http://localhost:4000/orders?userId=${user.id}`
        );

        setOrders(response.data);
      } catch (error) {
        toast.error("Unable to load orders");
        console.error(error);
      } finally {
        setLoadingOrders(false);
      }
    };

    if (user?.id) {
      fetchOrders();
    }
  }, [user?.id]);

  if (!user) {
    return null;
  }

  const calculateAge = (dob) => {
    if (!dob) return "Not available";

    const birthDate = new Date(dob);
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();

    const monthDifference = today.getMonth() - birthDate.getMonth();

    if (
      monthDifference < 0 ||
      (monthDifference === 0 && today.getDate() < birthDate.getDate())
    ) {
      age--;
    }

    return age;
  };

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    toast.success("Logged out successfully!");
    navigate("/");
  };

  const menuItems = [
    { name: "Home", icon: "⌂" },
    { name: "Product", icon: "▣" },
    { name: "Profile", icon: "♙" },
    { name: "Orders", icon: "▤" },
  ];

  const handleNavigation = (page) => {
    if (page === "Product") {
      navigate("/products");
    } else {
      setActivePage(page);
    }
  };

  return (
    <div className="user-dashboard">

      {/* SIDEBAR */}
      <aside className="user-sidebar">

        <div className="user-logo">
          <h2>LuxeNest</h2>
          <span>USER PANEL</span>
        </div>

        <div className="user-info">
          <div className="user-avatar">
            {user.username?.charAt(0).toUpperCase()}
          </div>

          <div>
            <h3>{user.username}</h3>
            <p>Customer</p>
          </div>
        </div>

        <nav className="user-menu">
          {menuItems.map((item) => (
            <button
              key={item.name}
              className={activePage === item.name ? "active" : ""}
              onClick={() => handleNavigation(item.name)}
            >
              <span>{item.icon}</span>
              {item.name}
            </button>
          ))}
        </nav>

        <button className="user-logout" onClick={handleLogout}>
          ↪ Logout
        </button>

      </aside>

      {/* MAIN CONTENT */}
      <main className="user-main">

        <header className="user-header">
          <div>
            <h2>{activePage}</h2>
            <p>Welcome back, {user.username}!</p>
          </div>

          <div className="header-profile">
            <span>Welcome, {user.username}</span>
            <div className="small-avatar">
              {user.username?.charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        {/* HOME */}
        {activePage === "Home" && (
          <section>

            <div className="welcome-banner">
              <div>
                <p>WELCOME TO LUXENEST</p>
                <h1>Discover Something Beautiful.</h1>
                <p>
                  Explore our latest collection and find products
                  that match your style.
                </p>

                <button onClick={() => navigate("/products")}>
                  Explore Products →
                </button>
              </div>
            </div>

            <div className="user-stats">

              <div className="user-stat-card">
                <span>▣</span>
                <h3>{orders.length}</h3>
                <p>Total Orders</p>
              </div>

              <div className="user-stat-card">
                <span>♙</span>
                <h3>{user.username}</h3>
                <p>Customer Name</p>
              </div>

              <div className="user-stat-card">
                <span>✉</span>
                <h3>Active</h3>
                <p>Account Status</p>
              </div>

            </div>

          </section>
        )}

        {/* PROFILE */}
        {activePage === "Profile" && (
          <section className="profile-section">

            <h2>My Profile</h2>
            <p>View your personal information.</p>

            <div className="profile-card">

              <div className="profile-heading">
                <div className="profile-avatar">
                  {user.username?.charAt(0).toUpperCase()}
                </div>

                <div>
                  <h2>{user.username}</h2>
                  <p>Registered Customer</p>
                </div>
              </div>

              <div className="profile-details">

                <div>
                  <label>Username</label>
                  <h4>{user.username || "Not available"}</h4>
                </div>

                <div>
                  <label>Contact</label>
                  <h4>{user.contact || "Not available"}</h4>
                </div>

                <div>
                  <label>Email</label>
                  <h4>{user.email || "Not available"}</h4>
                </div>

                <div>
                  <label>Password</label>
                  <h4>••••••••</h4>
                </div>

                <div>
                  <label>Date of Birth</label>
                  <h4>{user.dob || "Not available"}</h4>
                </div>

                <div>
                  <label>Age</label>
                  <h4>{calculateAge(user.dob)}</h4>
                </div>

                <div>
                  <label>Place</label>
                  <h4>{user.place || "Not available"}</h4>
                </div>

                <div>
                  <label>Customer ID</label>
                  <h4>{user.id}</h4>
                </div>

              </div>

            </div>
          </section>
        )}

        {/* ORDERS */}
        {activePage === "Orders" && (
          <section className="orders-section">

            <h2>My Orders</h2>
            <p>Track and manage your purchases.</p>

            {loadingOrders ? (
              <p>Loading your orders...</p>
            ) : orders.length === 0 ? (

              <div className="empty-orders">
                <div>▤</div>
                <h3>No Orders Yet</h3>
                <p>
                  You haven't placed any orders.
                  Start exploring our products!
                </p>

                <button onClick={() => navigate("/products")}>
                  Start Shopping
                </button>
              </div>

            ) : (

              <div className="orders-list">

                {orders.map((order) => (
                  <div className="order-card" key={order.id}>

                    <h3>Order #{order.id}</h3>

                    <p>
                      <strong>Order Date:</strong> {order.date || "Not available"}
                    </p>

                    <p>
                      <strong>Total:</strong> ₹{order.total}
                    </p>

                    <p>
                      <strong>Status:</strong>{" "}
                      <span className="order-status">
                        {order.status || "Pending"}
                      </span>
                    </p>

                    {order.items?.map((item, index) => (
                      <p key={index}>
                        {item.title} × {item.quantity}
                      </p>
                    ))}

                  </div>
                ))}

              </div>

            )}

          </section>
        )}

      </main>
    </div>
  );
};

export default User;