
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import "./AddProduct.css";

const AddProduct = () => {
  const navigate = useNavigate();

  const [product, setProduct] = useState({
    title: "",
    price: "",
    category: "",
    image: "",
    stock: "",
    description: ""
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProduct((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (Number(product.price) <= 0 || Number(product.stock) < 0) {
      toast.error("Enter a valid price and stock quantity");
      return;
    }

    const newProduct = {
      ...product,
      price: Number(product.price),
      stock: Number(product.stock)
    };

    try {
      setLoading(true);

      await axios.post(
        "http://localhost:4000/products",
        newProduct
      );

      toast.success("Product added successfully!");

      setProduct({
        title: "",
        price: "",
        category: "",
        image: "",
        stock: "",
        description: ""
      });

      navigate("/admin/products");

    } catch (error) {
      console.error("Add product error:", error);
      toast.error("Unable to add product. Check your JSON Server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-product-page">

      <div className="add-product-header">
        <div>
          <h1>Add New Product</h1>
          <p>Add a new product to your LuxeNest store.</p>
        </div>

        <button
          type="button"
          className="back-dashboard-btn"
          onClick={() => navigate("/admin")}
        >
          ← Dashboard
        </button>
      </div>

      <div className="add-product-container">

        <form onSubmit={handleSubmit} className="add-product-form">

          <h2>Product Information</h2>
          <p className="form-subtitle">
            Enter the details of your new product.
          </p>

          <div className="form-grid">

            <div className="form-group">
              <label>Product Name *</label>
              <input
                type="text"
                name="title"
                placeholder="Enter product name"
                value={product.title}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Product Category *</label>
              <select
                name="category"
                value={product.category}
                onChange={handleChange}
                required
              >
                <option value="">Select category</option>
                <option value="Fashion">Fashion</option>
                <option value="Electronics">Electronics</option>
                <option value="Shoes">Shoes</option>
                <option value="Accessories">Accessories</option>
                <option value="Home">Home & Living</option>
                <option value="Beauty">Beauty</option>
              </select>
            </div>

            <div className="form-group">
              <label>Product Price (₹) *</label>
              <input
                type="number"
                name="price"
                placeholder="Enter price"
                min="1"
                value={product.price}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Available Stock *</label>
              <input
                type="number"
                name="stock"
                placeholder="Enter stock quantity"
                min="0"
                value={product.stock}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group full-width">
              <label>Product Image URL *</label>
              <input
                type="url"
                name="image"
                placeholder="Paste product image URL"
                value={product.image}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group full-width">
              <label>Product Description *</label>
              <textarea
                name="description"
                placeholder="Write a product description..."
                rows="5"
                value={product.description}
                onChange={handleChange}
                required
              />
            </div>

          </div>

          {product.image && (
            <div className="product-preview">
              <h3>Image Preview</h3>
              <img
                src={product.image}
                alt="Product preview"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
                onLoad={(e) => {
                  e.currentTarget.style.display = "block";
                }}
              />
            </div>
          )}

          <div className="form-actions">
            <button
              type="button"
              className="cancel-btn"
              onClick={() => navigate("/admin")}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="save-product-btn"
              disabled={loading}
            >
              {loading ? "Saving..." : "＋ Add Product"}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};

export default AddProduct;