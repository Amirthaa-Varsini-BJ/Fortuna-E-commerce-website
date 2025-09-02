import React, { useEffect, useState } from 'react';
import products from '../products.json'
import { useNavigate } from 'react-router-dom';

export default function Wishlist() {
  const [wishlistItems, setWishlistItems] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const items = JSON.parse(localStorage.getItem('wishlist')) || [];
    setWishlistItems(items);
  }, []);

  const addToCart = (item) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (cart.find(i => i._id === item._id)) {
      alert("Already in cart!");
      return;
    }

    cart.push(item);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(`${item.name} added to cart.`);
  };

  return (
    <div className="container mt-5 text-warning">
      <h2 className="text-center mb-4">❤️ Your Wishlist</h2>

      {wishlistItems.length === 0 ? (
        <p className="text-center">Your wishlist is empty.</p>
      ) : (
        <div className="row">
          {wishlistItems.map(item => (
            <div className="col-md-4 mb-4" key={item._id}>
              <div className="card bg-dark text-warning border-warning h-100">
                <img
                  src={item.img}
                  className="card-img-top"
                  alt={item.name}
                  style={{ height: '200px', objectFit: 'cover' }}
                />
                <div className="card-body d-flex flex-column justify-content-between">
                  <div>
                    <h5>{item.name}</h5>
                    <p>₹{item.price}</p>
                  </div>
                  <div className="mt-3 d-grid gap-2">
                    <button
                      className="btn btn-success"
                      onClick={() => addToCart(item)}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
