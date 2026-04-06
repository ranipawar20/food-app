import React from 'react';
import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <h1>Welcome to Food App 🍔</h1>
      <p>Order your favorite food!</p>

      <button onClick={() => navigate('/menu')}>
        View Menu
      </button>
    </div>
  );
}

export default Home;