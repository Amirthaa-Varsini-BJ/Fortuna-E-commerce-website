import React, { useEffect, useState } from 'react';
import products from '../products.json';
import { useNavigate } from 'react-router-dom';

export default function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const items = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(items);
  }, []);

 const buyNow = (item) => {
  localStorage.setItem("selectedProduct", JSON.stringify(item));
  navigate("/payment");
};

  const moveToWishlist = (item) => {
    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

    if (wishlist.find(i => i._id === item._id)) {
      alert("Already in wishlist!");
      return;
    }

    wishlist.push(item);
    localStorage.setItem("wishlist", JSON.stringify(wishlist));

    // Remove from cart
    const updated = cartItems.filter(p => p._id !== item._id);
    setCartItems(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  const deleteFromCart = (item) => {
    const updated = cartItems.filter(p => p._id !== item._id);
    setCartItems(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  return (
    <div className="container mt-5 text-warning">
      <h2 className="text-center mb-4">🛒 Your Cart</h2>

      {cartItems.length === 0 ? (
        <p className="text-center">Cart is empty.</p>
      ) : (
        <div className="row">
          {cartItems.map(item => (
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
                    <p>Price: ₹{item.price}</p>
                  </div>
                  <div className="mt-3 d-grid gap-2">
                    <button
                      className="btn btn-success"
                      onClick={() => buyNow(item)}
                    >
                      Buy Now
                    </button>
                    <button
                      className="btn btn-warning"
                      onClick={() => moveToWishlist(item)}
                    >
                      Move to Wishlist
                    </button>
                    <button
                      className="btn btn-outline-danger"
                      onClick={() => deleteFromCart(item)}
                    >
                      Delete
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
