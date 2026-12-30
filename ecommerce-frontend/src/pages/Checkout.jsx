import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';

function Checkout() {
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [phone, setPhone] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  const { cartItems, totalPrice } = location.state || {};

  const handleOrderSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };

      const orderData = {
        orderItems: cartItems,
        totalPrice: totalPrice,
        shippingAddress: { address, city, phone },
      };

      const response = await axios.post('https://ecommerce-backend-6m5s.onrender.com/api/orders', orderData, config);

      if (response.status === 201 || response.status === 200) {
        alert('Order placed successfully!');
        navigate('/my-orders');
      }
    } catch (error) {
      console.error('Order error:', error);
      alert('Error placing order. Please try again.');
    }
  };

  return (
    <div className="container mt-5">
      <h2>Shipping Address</h2>
      <form onSubmit={handleOrderSubmit} className="mt-4">
        <div className="mb-3">
          <label className="form-label">Address / Street</label>
          <input 
            type="text" 
            className="form-control" 
            value={address} 
            onChange={(e) => setAddress(e.target.value)} 
            required 
          />
        </div>
        <div className="mb-3">
          <label className="form-label">City</label>
          <input 
            type="text" 
            className="form-control" 
            value={city} 
            onChange={(e) => setCity(e.target.value)} 
            required 
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Phone Number</label>
          <input 
            type="text" 
            className="form-control" 
            value={phone} 
            onChange={(e) => setPhone(e.target.value)} 
            required 
          />
        </div>
        <button type="submit" className="btn btn-success">
          Proceed & Place Order
        </button>
      </form>
    </div>
  );
}

export default Checkout;