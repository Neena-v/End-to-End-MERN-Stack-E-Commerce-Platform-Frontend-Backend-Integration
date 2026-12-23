import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  const productId = product._id || product.id;

  return (
    <Link to={`/product/${productId}`} style={{ textDecoration: 'none', color: 'inherit' }}>
      <div className="product-card" style={{ width: '260px', border: '1px solid #ddd', borderRadius: '8px', padding: '15px', backgroundColor: '#fff', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
  <img src={product.image} alt={product.name} style={{ width: '100%', height: '180px', objectFit: 'cover', borderRadius: '6px' }} />
  <h3 style={{ fontSize: '16px', margin: '10px 0 5px' }}>{product.name}</h3>
  <p style={{ fontSize: '14px', color: '#666' }}>{product.description}</p>
  <p style={{ fontWeight: 'bold', color: '#333' }}>₹{product.price}</p>
</div>
    </Link>
  );
};

export default ProductCard;