
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Admin.css";

const Admin = () => {
  const navigate = useNavigate();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [orderRes, productRes, userRes] = await Promise.all([
          axios.get("http://localhost:4000/orders"),
          axios.get("http://localhost:4000/products"),
          axios.get("http://localhost:4000/users")
        ]);

        setOrders(orderRes.data);
        setProducts(productRes.data);
        setCustomers(userRes.data);
      } catch (error) {
        console.error("Dashboard loading error:", error);
      }
    };

    fetchDashboardData();
  }, []);

  const totalRevenue = orders.reduce(
    (total, order) => total + Number(order.total || 0),
    0
  );

  const formatCurrency = (amount) =>
    amount.toLocaleString("en-IN", {
      maximumFractionDigits: 2
    });

  const logout = () => {
    localStorage.removeItem("loggedInAdmin");
    navigate("/admin-login");
  };

  const menuItems = [
    { name: "Dashboard", icon: "📊", path: "/admin" },
    { name: "Products", icon: "🛍️", path: "/admin/products" },
    { name: "Orders", icon: "📦", path: "/admin/orders" },
    { name: "Customers", icon: "👥", path: "/admin/customers" },
    { name: "Analytics", icon: "📈", path: "/admin/analytics" }
  ];

  const weeklySales = [
    { day: "Mon", height: 35 },
    { day: "Tue", height: 55 },
    { day: "Wed", height: 43 },
    { day: "Thu", height: 75 },
    { day: "Fri", height: 51 },
    { day: "Sat", height: 85 },
    { day: "Sun", height: 65 }
  ];

  return (
    <div className="admin-dashboard">

      {/* Mobile Menu Button */}
      <button
        className="mobile-menu-btn"
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        ☰
      </button>

      {/* Sidebar */}
      <aside className={`admin-sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>

        <div className="admin-logo">
          Luxe<span>Nest</span>
        </div>

        <p className="menu-heading">MAIN MENU</p>

        <nav className="admin-navigation">
          {menuItems.map((item) => (
            <button
              key={item.name}
              className={`admin-nav-item ${
                item.name === "Dashboard" ? "active" : ""
              }`}
              onClick={() => {
                navigate(item.path);
                setSidebarOpen(false);
              }}
            >
              <span>{item.icon}</span>
              {item.name}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <button
            className="admin-nav-item"
            onClick={() => navigate("/admin/settings")}
          >
            <span>⚙️</span>
            Settings
          </button>

          <button className="admin-nav-item logout-btn" onClick={logout}>
            <span>🚪</span>
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="admin-main">

        {/* Header */}
        <header className="admin-topbar">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome back, Administrator 👋</p>
          </div>

          <div className="admin-profile">
            <div className="admin-avatar">A</div>
            <div>
              <h3>Admin</h3>
              <p>Super Administrator</p>
            </div>
          </div>
        </header>

        {/* Sale Banner */}
        <section className="admin-sale-banner">
          <div className="sale-content">
            <span className="sale-tag">LIMITED TIME OFFER</span>
            <h2>MEGA SALE – 50% OFF!</h2>
            <p>
              Give your customers amazing deals. Celebrate shopping
              with exclusive discounts across LuxeNest.
            </p>

            <button onClick={() => navigate("/admin/products")}>
              Manage Sale Products →
            </button>
          </div>

          <div className="sale-visual">
            <div className="sale-circle">
              <span>UP TO</span>
              <strong>50%</strong>
              <span>OFF</span>
            </div>
            <span className="sale-star">✦</span>
          </div>
        </section>

        {/* Statistics */}
        <section className="admin-stats">

          <div className="stat-card">
            <div className="stat-top">
              <span>Total Revenue</span>
              <span>💰</span>
            </div>
            <h2>₹{formatCurrency(totalRevenue)}</h2>
            <p><span>↗</span> From all placed orders</p>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>Total Orders</span>
              <span>📦</span>
            </div>
            <h2>{orders.length.toLocaleString("en-IN")}</h2>
            <p><span>↗</span> Orders received</p>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>Total Customers</span>
              <span>👥</span>
            </div>
            <h2>{customers.length.toLocaleString("en-IN")}</h2>
            <p><span>↗</span> Registered customers</p>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>Total Products</span>
              <span>🛍️</span>
            </div>
            <h2>{products.length.toLocaleString("en-IN")}</h2>
            <p><span>↗</span> Products in store</p>
          </div>

        </section>

        {/* Sales and Quick Actions */}
        <section className="dashboard-middle">

          <div className="dashboard-panel sales-panel">
            <div className="panel-heading">
              <div>
                <h2>Sales Overview</h2>
                <p>Weekly performance</p>
              </div>
              <span className="panel-label">This Week</span>
            </div>

            <div className="sales-chart">
              {weeklySales.map((item) => (
                <div className="chart-column" key={item.day}>
                  <div className="chart-bar-area">
                    <div
                      className="chart-bar"
                      style={{ height: `${item.height}%` }}
                    ></div>
                  </div>
                  <span>{item.day}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="dashboard-panel quick-panel">
            <h2>Quick Actions</h2>
            <p>Manage your store</p>

            <button
              className="quick-action"
              onClick={() => navigate("/admin/add-product")}
            >
              <span>＋</span> Add New Product
            </button>

            <button
              className="quick-action"
              onClick={() => navigate("/admin/products")}
            >
              🛍️ Manage Products
            </button>

            <button
              className="quick-action"
              onClick={() => navigate("/admin/orders")}
            >
              📦 View Orders
            </button>
          </div>

        </section>

        {/* Recent Orders */}
        <section className="dashboard-panel recent-orders">
          <div className="panel-heading">
            <div>
              <h2>Recent Orders</h2>
              <p>Latest customer purchases</p>
            </div>

            <button
              className="view-all-btn"
              onClick={() => navigate("/admin/orders")}
            >
              View All →
            </button>
          </div>

          {orders.length === 0 ? (
            <div className="empty-orders">
              <span>📦</span>
              <h3>No orders yet</h3>
              <p>Customer orders will appear here.</p>
            </div>
          ) : (
            <div className="orders-table-wrapper">
              <table className="admin-orders-table">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Date</th>
                    <th>Amount</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {[...orders].reverse().slice(0, 5).map((order) => (
                    <tr key={order.id}>
                      <td>#{order.id}</td>
                      <td>{order.customer?.name || "Customer"}</td>
                      <td>{order.date || "N/A"}</td>
                      <td>₹{formatCurrency(Number(order.total || 0))}</td>
                      <td>
                        <span className="order-badge">
                          {order.status || "Pending"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <footer className="admin-footer">
          © 2026 LuxeNest. All Rights Reserved.
        </footer>

      </main>
    </div>
  );
};

export default Admin;
