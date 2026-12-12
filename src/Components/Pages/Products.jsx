
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import "./Products.css";

const API = "http://localhost:4000/products";

const Products = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isAdmin = location.pathname.startsWith("/admin");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    let ignore = false;

    const loadProducts = async () => {
      try {
        const response = await axios.get(API);
        if (!ignore) setProducts(response.data);
      } catch (error) {
        console.error(error);
        if (!ignore) toast.error("Unable to load products.");
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    loadProducts();

    return () => {
      ignore = true;
    };
  }, []);

  const addToCart = (product) => {
    const existingCart = JSON.parse(
      localStorage.getItem("cart") || "[]"
    );

    const existingItem = existingCart.find(
      (item) => String(item.id) === String(product.id)
    );

    let updatedCart;

    if (existingItem) {
      updatedCart = existingCart.map((item) =>
        String(item.id) === String(product.id)
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    } else {
      updatedCart = [
        ...existingCart,
        { ...product, quantity: 1 }
      ];
    }

    localStorage.setItem("cart", JSON.stringify(updatedCart));
    toast.success("Product added to cart!");
  };

  const deleteProduct = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) {
      return;
    }

    try {
      await axios.delete(`${API}/${id}`);
      setProducts((previous) =>
        previous.filter((product) => product.id !== id)
      );
      toast.success("Product deleted successfully!");
    } catch (error) {
      console.error(error);
      toast.error("Unable to delete product.");
    }
  };

  const categories = [
    "All",
    ...new Set(products.map((p) => p.category).filter(Boolean))
  ];

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="products-page">

      <div className="products-header">
        <div>
          <h1>{isAdmin ? "Product Management" : "Explore Products"}</h1>
          <p>
            {isAdmin
              ? "Manage your LuxeNest store products."
              : "Discover products from the LuxeNest collection."}
          </p>
        </div>

        <div className="products-header-buttons">
          {isAdmin ? (
            <>
              <button
                className="dashboard-btn"
                onClick={() => navigate("/admin")}
              >
                ← Dashboard
              </button>

              <button
                className="add-product-btn"
                onClick={() => navigate("/admin/add-product")}
              >
                + Add New Product
              </button>
            </>
          ) : (
            <>
              <button
                className="dashboard-btn"
                onClick={() => navigate("/user")}
              >
                ← Dashboard
              </button>

              <button
                className="add-product-btn"
                onClick={() => navigate("/cart")}
              >
                🛒 View Cart
              </button>
            </>
          )}
        </div>
      </div>

      {isAdmin && (
        <div className="products-stats">
          <div className="stat-card">
            <span>Total Products</span>
            <h2>{products.length}</h2>
          </div>

          <div className="stat-card">
            <span>Showing Products</span>
            <h2>{filteredProducts.length}</h2>
          </div>

          <div className="stat-card">
            <span>Categories</span>
            <h2>{categories.length - 1}</h2>
          </div>
        </div>
      )}

      <div className="products-toolbar">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="products-message">
          <h2>Loading Products...</h2>
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="products-message">
          <h2>No Products Found</h2>
          <p>Try another search or category.</p>
        </div>
      ) : (
        <div className="products-grid">
          {filteredProducts.map((product) => (
            <div className="product-card" key={product.id}>

              <div className="product-card-image">
                <img src={product.image} alt={product.title} />
              </div>

              <div className="product-card-content">
                <span className="product-category">
                  {product.category}
                </span>

                <h3>{product.title}</h3>

                <div className="product-rating">
                  ⭐ {product.rating?.rate ?? "N/A"}
                  <span>
                    ({product.rating?.count ?? 0} reviews)
                  </span>
                </div>

                <div className="product-card-bottom">
                  <h2>₹{Number(product.price).toFixed(2)}</h2>

                  {isAdmin && (
                    <span className="product-stock">
                      Stock: {product.stock ?? "N/A"}
                    </span>
                  )}
                </div>

                {isAdmin ? (
                  <div className="admin-product-actions">
                    <button
                      className="view-more-btn"
                      onClick={() =>
                        navigate(`/admin/products/${product.id}`)
                      }
                    >
                      View More →
                    </button>

                    <button
                      className="view-more-btn"
                      onClick={() => deleteProduct(product.id)}
                    >
                      Delete
                    </button>
                  </div>
                ) : (
                  <button
                    className="view-more-btn"
                    onClick={() => addToCart(product)}
                  >
                    🛒 Add to Cart
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Products;
