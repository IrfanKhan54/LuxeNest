
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import './ProductDetails.css';

const API = 'http://localhost:4000/products';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let ignore = false;

    const fetchProduct = async () => {
      try {
        const response = await axios.get(`${API}/${id}`);
        if (!ignore) setProduct(response.data);
      } catch (error) {
        console.error(error);
        if (!ignore) toast.error('Product not found!');
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    fetchProduct();

    return () => {
      ignore = true;
    };
  }, [id]);

  if (loading) {
    return <h2 className="details-message">Loading product...</h2>;
  }

  if (!product) {
    return (
      <div className="details-message">
        <h2>Product Not Found</h2>
        <button onClick={() => navigate('/admin/products')}>
          Back to Products
        </button>
      </div>
    );
  }

  return (
    <div className="details-page">
      <button
        className="back-btn"
        onClick={() => navigate('/admin/products')}
      >
        ← Back to Products
      </button>

      <div className="details-container">
        <div className="details-image">
          <img src={product.image} alt={product.title} />
        </div>

        <div className="details-content">
          <span className="details-category">
            {product.category}
          </span>

          <h1>{product.title}</h1>

          <h2 className="details-price">
            ${Number(product.price).toFixed(2)}
          </h2>

          {product.rating && (
            <p className="details-rating">
              ⭐ {product.rating.rate} / 5
              ({product.rating.count} reviews)
            </p>
          )}

          <h3>Product Description</h3>
          <p className="details-description">
            {product.description}
          </p>

          <p><strong>Stock:</strong> {product.stock ?? 'N/A'}</p>

          <button
            className="details-back-btn"
            onClick={() => navigate('/admin/products')}
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
