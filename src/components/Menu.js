import React from 'react';
import { useNavigate } from 'react-router-dom';

function Menu() {

  const navigate = useNavigate();

  const foods = [
    { name: "Pizza", price: 200 },
    { name: "Burger", price: 120 },
    { name: "Pasta", price: 150 }
  ];

  const addToCart = (item) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(item);
    localStorage.setItem("cart", JSON.stringify(cart));

    alert(item.name + " added to cart");
  };

  return (
    <div className="container">
      <h1>Menu</h1>

      {foods.map((f, index) => (
        <div key={index} className="card">
          <h3>{f.name}</h3>
          <p>₹{f.price}</p>
          <button onClick={() => addToCart(f)}>Add to Cart</button>
        </div>
      ))}

      <button onClick={() => navigate('/cart')}>
        Go to Cart
      </button>
    </div>
  );
}

export default Menu;