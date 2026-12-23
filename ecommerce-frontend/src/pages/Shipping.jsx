import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';
import axiosInstance from '../api/axiosInstance';

function Shipping() {
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [phone, setPhone] = useState('');

  const navigate = useNavigate();
  const location = useLocation();
  const buyNowItems = location.state?.orderItems || [];

  const cartItems = useSelector((state) => state.cart.cartItems || []);
  const totalPrice = cartItems.reduce((acc, item) => acc + Number(item.price || 0) * (item.quantity || 1), 0);

  const handleSubmit = async (e) => {
    e.preventDefault();
  const storedUserInfo = localStorage.getItem('userInfo');
        let token = null;
        try {
            const parsedUserInfo = JSON.parse(storedUserInfo);
            token = parsedUserInfo?.token || storedUserInfo;
        } catch (error) {
            token = storedUserInfo;
        }

    if (!token) {
      alert('please log in first');
      navigate('/login');
      return;
    }

    if (!address || !city || !postalCode || !phone) {
      alert('please fill in all the fields');
      return;
    }

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };
      const orderData = {
  orderItems: (buyNowItems.length > 0 ? buyNowItems : cartItems).map((item) => ({
   product: item.product || item._id,
    quantity: item.quantity || 1,
    price: item.price
  })),
  shippingAddress: {
    address,
    city,
    postalCode,
    phone,
  },
  totalPrice: totalPrice,
};

   const response = await axiosInstance.post('/orders', orderData, config);
      if (response.status === 201 || response.status === 200) {

        alert('order placed successfully');
        navigate('/my-orders');
      }
    } catch (error) {
     console.error('Order placement error:', error);
alert(error.response ? error.response.data.message || JSON.stringify(error.response.data) : error.message);
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: '600px' }}>
      <h2 className="mb-4">Shipping Address</h2>
      
      <form onSubmit={handleSubmit} className="border p-4 rounded shadow-sm bg-light">
        <div className="mb-3">
          <label className="form-label">Address / House Name</label>
          <input
            type="text"
            className="form-control"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Enter your address"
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
            placeholder="Enter city"
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Postal Code / PIN</label>
          <input
            type="text"
            className="form-control"
            value={postalCode}
            onChange={(e) => setPostalCode(e.target.value)}
            placeholder="Enter postal code"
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
            placeholder="Enter phone number"
            required
          />
        </div>

        <button type="submit" className="btn btn-success w-100 py-2">
          Place Order (${totalPrice.toFixed(2)})
        </button>
      </form>
    </div>
  );
}

export default Shipping;