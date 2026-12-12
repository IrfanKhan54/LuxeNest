import { NavLink, useLocation, useNavigate } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/");
  };

  const handleLinkClick = () => {
    // NavLink handles navigation
  };
  const location = useLocation();
  let path  = location.pathname;

  return (
    <header className="admin-header">
      <div className="admin-brand">
        <div className="brand-icon">L</div>
        <div>
          <h2>LuxeNest</h2>
          <span>ADMIN PANEL</span>
        </div>
      </div>

      <nav className="admin-nav">
        <NavLink
          to="/adminportal"
          end
          onClick={handleLinkClick}
        >
          Home
        </NavLink>

        <NavLink to="/products">
          Product
        </NavLink>

        <NavLink to="/addproduct">
          AddProduct
        </NavLink>

        <NavLink to="/home4">
          Home4
        </NavLink>

        <NavLink to="/home5">
          Home5
        </NavLink>
      </nav>

      <button className="logout-btn" onClick={handleLogout}>
        <span>↪</span> Logout
      </button>
    </header>
  );
};

export default Navbar;