import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Home.css";

const Home = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:4000/products")
      .then((response) => setProducts(response.data))
      .catch((error) => console.error("Error loading products:", error));
  }, []);

  const featuredProducts = products
    .filter((product) =>
      product.title?.toLowerCase().includes(search.toLowerCase())
    )
    .slice(0, 4);

  return (
    <div className="lux-home">
      {/* Navbar */}
      <nav className="lux-navbar">
        <button
          className="lux-brand"
          onClick={() => navigate("/adminportal")}
        >
          <span className="lux-logo">L</span>
          <span>
            <strong>LuxeNest</strong>
            <small>STYLE YOUR WORLD</small>
          </span>
        </button>

        <div className="lux-nav-links">
          <button className="active" onClick={() => navigate("/adminportal")}>
            Home
          </button>
          <button onClick={() => navigate("/products")}>Products</button>
          <button onClick={() => navigate("/products")}>Categories</button>
          <button onClick={() => navigate("/products")}>Deals</button>
          <a href="#about-luxenest">About Us</a>
          <button onClick={() => navigate("/products")}>Shop</button>
        </div>

        <div className="lux-nav-actions">
          <input
            type="search"
            placeholder="Search products..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              document
                .getElementById("lux-featured")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            aria-label="Search products"
          />
          <button
            className="lux-cart"
            aria-label="View products"
            onClick={() => navigate("/products")}
          >
            ♡
          </button>
          <button
            className="lux-login"
            onClick={() => navigate("/")}
          >
            Login
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className="lux-hero">
        <div className="lux-hero-content">
          <span className="lux-eyebrow">WELCOME TO LUXENEST</span>

          <h1>
            Shopping Made
            <br />
            <span>Simple & Special.</span>
          </h1>

          <p>
            Discover amazing products, exciting deals, and everyday essentials
            — all in one place.
          </p>

          <div className="lux-hero-buttons">
            <button
              className="lux-primary-btn"
              onClick={() => navigate("/products")}
            >
              Shop Now <span>→</span>
            </button>

            <button
              className="lux-secondary-btn"
              onClick={() => navigate("/products")}
            >
              Explore Products
            </button>
          </div>

          <div className="lux-highlights">
            <div>
              <strong>Quality</strong>
              <span>Products</span>
            </div>
            <div>
              <strong>Great</strong>
              <span>Deals</span>
            </div>
            <div>
              <strong>Easy</strong>
              <span>Shopping</span>
            </div>
          </div>
        </div>

        <div className="lux-hero-art">
          <div className="lux-gold-circle"></div>
          <div className="lux-shopping-bag">
            <div className="lux-bag-handle"></div>
            <div className="lux-bag-front">L</div>
          </div>

          <div className="lux-floating-card lux-deal-card">
            <span>✦</span>
            <div>
              <strong>Great Finds</strong>
              <small>Discover your favourites</small>
            </div>
          </div>

          <div className="lux-floating-card lux-favourite-card">
            <span>♡</span>
            <div>
              <strong>Made for You</strong>
              <small>Explore the collection</small>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="lux-benefits">
        <article>
          <span>✦</span>
          <div>
            <strong>Curated Collection</strong>
            <p>Products picked for you</p>
          </div>
        </article>

        <article>
          <span>✓</span>
          <div>
            <strong>Quality First</strong>
            <p>Shopping made worthwhile</p>
          </div>
        </article>

        <article>
          <span>♡</span>
          <div>
            <strong>Everyday Favourites</strong>
            <p>Find something you love</p>
          </div>
        </article>
      </section>

      {/* Featured Products */}
      <section className="lux-featured" id="lux-featured">
        <div className="lux-section-heading">
          <div>
            <span className="lux-eyebrow">EXPLORE OUR STORE</span>
            <h2>Featured Products</h2>
            <p>Discover something special for your everyday life.</p>
          </div>

          <button
            className="lux-view-all"
            onClick={() => navigate("/products")}
          >
            View All Products →
          </button>
        </div>

        {featuredProducts.length > 0 ? (
          <div className="lux-product-grid">
            {featuredProducts.map((product) => (
              <article className="lux-product-card" key={product.id}>
                <div className="lux-product-image">
                  <span className="lux-product-badge">
                    {product.category}
                  </span>
                  <img src={product.image} alt={product.title} loading="lazy" />
                </div>

                <div className="lux-product-info">
                  <h3>{product.title}</h3>

                  <div className="lux-product-rating">
                    <span>★</span>{" "}
                    {product.rating?.rate ?? "New"}
                    {product.rating?.count != null &&
                      ` (${product.rating.count})`}
                  </div>

                  <div className="lux-product-bottom">
                    <strong>₹{Number(product.price).toFixed(2)}</strong>
                    <button
                      onClick={() =>
                        navigate(`/viewmore/${product.id}`)
                      }
                    >
                      View More →
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="lux-empty-state">
            {search
              ? `No products found for "${search}".`
              : "Loading products from your store..."}
          </div>
        )}
      </section>

      {/* About */}
      <section className="lux-about" id="about-luxenest">
        <span className="lux-eyebrow">THE LUXENEST EXPERIENCE</span>
        <h2>A Little Something Special, Every Day.</h2>
        <p>
          Explore a thoughtfully presented collection of products designed to
          make discovering your next favourite simple and enjoyable.
        </p>
        <button
          className="lux-primary-btn"
          onClick={() => navigate("/products")}
        >
          Explore the Store →
        </button>
      </section>

      <footer className="lux-footer">
        <span>© 2026 LuxeNest</span>
        <span>Discover your next favourite.</span>
      </footer>
    </div>
  );
};

export default Home;