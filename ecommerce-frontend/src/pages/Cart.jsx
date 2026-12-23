import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { removeFromCart, increaseQuantity, decreaseQuantity } from '../redux/slices/cartSlice';
import { useNavigate } from 'react-router-dom';

function Cart() {
  const cartItems = useSelector((state) => state.cart.cartItems || []);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const totalPrice = cartItems.reduce((acc, item) => acc + Number(item.price || 0) * (item.quantity || 1), 0);

const handlePlaceOrder = () => {
  const userInfo = JSON.parse(localStorage.getItem('userInfo') || 'null');
  const token = userInfo?.token;

  if (!token) {
    alert('Please login to place order');
    navigate('/login');
    return;
  }

  navigate('/shipping');
};
      

  return (
    <div className="container mt-5">
      <h2>Your Shopping Cart</h2>

      {cartItems.length === 0 ? (
        <div className="text-center mt-4">
          <p>Your cart is empty.</p>
          <Link to="/" className="btn btn-primary">Go to Home</Link>
        </div>
      ) : (
        <div className="row mt-4">
          {cartItems.map((item, index) => (
            <div key={index} className="col-md-12 mb-3 p-3 shadow-sm border rounded">
              <div className="row align-items-center">
                <div className="col-md-3">
                  <img src={item.image} alt={item.name} className="img-fluid rounded" style={{ height: '100px', objectFit: 'cover' }} />
                </div>
                <div className="col-md-6">
                  <h5>{item.name}</h5>
                  <p className="text-success mb-2">₹ {item.price}</p>
                  
                  <div className="d-flex align-items-center">
                    <button 
                      className="btn btn-outline-secondary btn-sm"
                      onClick={() => dispatch(decreaseQuantity(item.id || item._id))}
                    >
                      -
                    </button>
                    <span className="mx-3 fw-bold">{item.quantity || 1}</span>
                    <button 
                      className="btn btn-outline-secondary btn-sm"
                      onClick={() => dispatch(increaseQuantity(item.id || item._id))}
                    >
                      +
                    </button>
                  </div>
                </div>
                <div className="col-md-3 text-end">
                  <button 
                    className="btn btn-danger btn-sm"
                    onClick={() => dispatch(removeFromCart(item.id || item._id))}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
          <div className="col-md-12 text-end mt-3">
            <p className="lead fw-bold">Total Price: $ {totalPrice.toFixed(2)}</p>
            <button className="btn btn-success btn-lg" onClick={handlePlaceOrder}>
             Place Order
           </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;