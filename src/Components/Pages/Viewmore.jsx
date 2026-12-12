
import { useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import "./ViewMore.css";

const API = "http://localhost:4000/products";

const ViewMore = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  const isAdmin = location.pathname.startsWith("/admin");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(`${API}/${id}`);
        setProduct(response.data);
      } catch (error) {
        console.error("Product Error:", error);
        toast.error("Product not found!");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  // Add product to cart
  const addToCart = () => {
    const cart = JSON.parse(
      localStorage.getItem("cart") || "[]"
    );

    const existingItem = cart.find(
      (item) => String(item.id) === String(product.id)
    );

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({
        ...product,
        quantity: 1
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    toast.success("Product added to cart!");
  };

  if (loading) {
    return (
      <div className="view-loading">
        <h2>Loading Product...</h2>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="view-loading">
        <h2>Product Not Found</h2>

        <button onClick={() => navigate(-1)}>
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="view-more-page">

      {/* NAVBAR */}
      <header className="view-header">

        <h2>LuxeNest</h2>

        <div className="view-header-buttons">

          {!isAdmin && (
            <button onClick={() => navigate("/cart")}>
              View Cart
            </button>
          )}

          <button onClick={() => navigate(-1)}>
            ← Back
          </button>

        </div>

      </header>

      {/* PRODUCT DETAILS */}
      <div className="view-product-container">

        {/* IMAGE */}
        <div className="view-product-image">
          <img
            src={product.image}
            alt={product.title}
          />
        </div>

        {/* INFORMATION */}
        <div className="view-product-info">

          <span className="view-category">
            {product.category}
          </span>

          <h1>{product.title}</h1>

          <p className="view-description">
            {product.description}
          </p>

          <div className="view-rating">
            ⭐ {product.rating?.rate || "N/A"}

            <span>
              ({product.rating?.count || 0} Reviews)
            </span>
          </div>

          <h2 className="view-price">
            ₹{Number(product.price).toFixed(2)}
          </h2>

          <p className="view-stock">
            <strong>Stock:</strong>{" "}
            {product.stock ?? "Available"}
          </p>

          <div className="view-buttons">

            {!isAdmin && (
              <button
                className="add-cart-btn"
                onClick={addToCart}
              >
                Add to Cart
              </button>
            )}

            <button
              className="back-shopping-btn"
              onClick={() =>
                navigate(
                  isAdmin
                    ? "/admin/products"
                    : "/products"
                )
              }
            >
              Back to Products
            </button>

          </div>

        </div>

      </div>

    </div>
  );
};

export default ViewMore;
