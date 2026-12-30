import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/slices/cartSlice';
import { useNavigate } from 'react-router-dom';
import Recommendations from '../components/Recommendations';

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`https://ecommerce-backend-6m5s.onrender.com/api/products/${id}`)
      .then(response => {
        setProduct(response.data);
        setLoading(false);
      })
      .catch(error => {
        console.error("Error fetching product details:", error);
        setLoading(false);
      });
  }, [id]);

  const handleBuyNow = async () => {
   const userInfo = JSON.parse(localStorage.getItem('userInfo') || '{}');
const token = userInfo?.token;
   

   
try {
  navigate('/shipping', {
    state: {
      orderItems: [
        {
          product: product._id || product.id,
          name: product.name,
          image: product.image,
          price: product.price,
          quantity: 1
        }
      ],
      totalPrice: product.price
    }
  });
} catch (error) {
  console.error('Buy Now error:', error);
}
    
  };

  if (loading) {
    return <div className="text-center mt-5">Loading...</div>;
  }

  if (!product) {
    return <div className="text-center mt-5">Product not found!</div>;
  }

  return (
    <div className="container mt-5">
      <Link to="/" className="btn btn-secondary mb-4">← Back to Home</Link>
      <div className="row">
        <div className="col-md-6">
          <img src={product.image} alt={product.name} className="img-fluid rounded shadow" style={{ maxHeight: '400px', width: '100%', objectFit: 'cover' }} />
        </div>
      
        <div className="col-md-6">
          <h2>{product.name}</h2>
          <p className="text-muted">Category: {product.category}</p>
          <h4 className="text-success">₹ {product.price}</h4>
          <p className="mt-3"><strong>Description:</strong> {product.description}</p>
          <p><strong>Stock Available:</strong> {product.stock}</p>
          <div className="d-flex gap-2 mt-3">
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleBuyNow}
            >
              Buy Now
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                console.log("Clicked product:", product);
                dispatch(addToCart(product));
                navigate('/cart');
              }}
            >
              Add to Cart
            </button>
          </div>

        </div>
      </div>
      <Recommendations productIds={[product._id]} />
    </div>
  );
}

export default ProductDetail;