import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Cart() {

  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    let data = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(data);
  }, []);

  return (
    <div className="container">
      <h1>Your Cart 🛒</h1>

      {cart.map((item, index) => (
        <p key={index}>{item.name} - ₹{item.price}</p>
      ))}

      <button onClick={() => navigate('/')}>
        Back to Home
      </button>
    </div>
  );
}

export default Cart;