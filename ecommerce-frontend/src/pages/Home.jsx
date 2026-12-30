import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../redux/slices/productSlice2.js';
import ProductCard from '../components/ProductCard';
import { logout } from '../redux/slices/authSlice';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [sortOrder, setSortOrder] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [recommendations, setRecommendations] = useState([]);
const handleLogout = () => {
  dispatch(logout());
  navigate('/login');
};

useEffect(() => {
  fetch("https://ecommerce-backend-6m5s.onrender.com/api/analytics/recommendations")
    .then((res) => res.json())
    .then((data) => {
      setRecommendations(data.recommendations || []);
    })
    .catch((err) => console.log("Recommendation error:", err));
}, []);

  const { items: products, loading, error } = useSelector((state) => state.products);

  const filteredProducts = products?.filter((product) =>
  product.name.toLowerCase().includes(searchTerm.toLowerCase())
);
const categoryFilteredProducts = filteredProducts.filter((product) =>
  selectedCategory === "" || product.category === selectedCategory
);
const sortedProducts = [...categoryFilteredProducts].sort((a, b) => {
  if (sortOrder === "low") return a.price - b.price;
  if (sortOrder === "high") return b.price - a.price;
  return 0;
});

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <div style={{ padding: '20px' }}>
      <button onClick={handleLogout}>Logout</button>
      <h2>Our Products</h2>

      <input
  type="text"
  placeholder="Search products..."
  value={searchTerm}
onChange={(e) => setSearchTerm(e.target.value)}
  style={{
    padding: "10px",
    width: "250px",
    marginBottom: "20px",
  }}
/>
<select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
  <option value="">All Products</option>
  <option value="Electronics">Electronics</option>
</select>

<select
  value={sortOrder}
  onChange={(e) => setSortOrder(e.target.value)}
>
  <option value="">Sort by Price</option>
  <option value="low">Price: Low to High</option>
  <option value="high">Price: High to Low</option>
</select>

      {loading && <p>Loading products...</p>}
      {
      error && <p style={{ color: 'red' }}>Error: {error}</p>}

{recommendations.length > 0 && (
  <div style={{ marginBottom: "20px" }}>
    <h2>Recommended Products</h2>
    <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
      {recommendations.map((product) => (
        <ProductCard
          key={product._id}
          product={product}
        />
      ))}
    </div>
  </div>
)}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', justifyContent: 'center' }}>
  {sortedProducts && sortedProducts.map((product) => (
    <ProductCard key={product._id || product.id} product={product} />
  ))}
</div>
    </div>
  );
};

export default Home;