import React from 'react';
import products from '../products.json';
import { useNavigate } from 'react-router-dom';

function Product() {
  const navigate = useNavigate();

  const addToCart = (item) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const exists = cart.find(p => p._id === item._id);
    if (!exists) {
      cart.push(item);
      localStorage.setItem("cart", JSON.stringify(cart));
      alert("Added to cart");
    } else {
      alert("Already in cart");
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="text-warning">Products</h2>
      <div className="row">
        {products.slice(0, 12).map((p, index) => (
          <div className="col-md-3 mb-4" key={index}>
            <div className="card bg-dark text-white">
            <img
  src={p.img}
  alt={p.name}
  onError={(e) => {
    e.target.src = "https://via.placeholder.com/300x200?text=No+Image";
  }}
  className="card-img-top"
/>


              <div className="card-body">
                <h5 className="card-title">{p.name}</h5>
                <p className="card-text">₹{p.price}</p>
                <button className="btn btn-warning btn-sm" onClick={() => addToCart(p)}>Add to Cart</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Product;
