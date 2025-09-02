import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import defaultData from '../products.json';

const categoryLabels = {
  men: "👔 Dress for Men",
  women: "👗 Dress for Women",
  jewel: "💍 Jewelry"
};

const Ind = () => {
  const [products, setProducts] = useState([]);
  const [displayed, setDisplayed] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem('cart')) || []);
  const navigate = useNavigate();

  useEffect(() => {
    const local = JSON.parse(localStorage.getItem('productsDB'));
    const data = local || defaultData;
    setProducts(data);
    setDisplayed(data);
    localStorage.setItem('productsDB', JSON.stringify(data));
  }, []);

  useEffect(() => {
    let filtered = products;
    if (category !== 'All') {
      filtered = filtered.filter((p) => p.category === category);
    }
    if (search.trim()) {
      filtered = filtered.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase())
      );
    }
    setDisplayed(filtered);
  }, [search, category, products]);

  const addToCart = (product) => {
    const exists = cart.find((item) => item._id === product._id);
    if (exists) {
      alert('Already in cart!');
      return;
    }

    if (product.stockQuantity === 0) {
      alert('❌ Product is out of stock!');
      return;
    }

    const updated = [...cart, product];
    setCart(updated);
    localStorage.setItem('cart', JSON.stringify(updated));
    alert(`${product.name} added to cart.`);
  };

  const availableCategories = [...new Set(products.map((p) => p.category))];

  return (
    <div className="container my-4 p-4 rounded" style={{ backgroundColor: '#f4f4f4', minHeight: '100vh' }}>
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
        <h2 className="text-dark fw-bold">🛍️ Fortuna Products</h2>

        <div className="d-flex align-items-center gap-2 flex-wrap">
          <button className="btn btn-outline-dark" onClick={() => navigate('/cart')}>🛒 Cart</button>
          <button className="btn btn-outline-danger" onClick={() => navigate('/wishlist')}>❤️ Wishlist</button>
          <button className="btn btn-outline-info" onClick={() => navigate('/history')}>📜 History</button>
          <button
            className="btn btn-outline-secondary"
            onClick={() => {
              localStorage.removeItem('user');
              window.location.href = '/';
            }}
          >🚪 Logout</button>

          <div className="input-group">
            <span className="input-group-text bg-white border-warning text-dark">🔍</span>
            <input
              type="text"
              placeholder="Search..."
              className="form-control border-warning"
              style={{ backgroundColor: '#fff', color: '#333' }}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="mb-4">
        <select
          className="form-select border-warning w-auto"
          style={{ backgroundColor: '#fff', color: '#333' }}
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="All">All Categories</option>
          {availableCategories.map((cat) => (
            <option key={cat} value={cat}>
              {categoryLabels[cat] || cat}
            </option>
          ))}
        </select>
      </div>

      <div className="row">
        {displayed.map((product) => (
          <div className="col-md-4 mb-4" key={product._id}>
            <div className="card h-100 border border-warning" style={{ backgroundColor: '#222', color: 'gold' }}>
              <img
  src={product.img}
  className="card-img-top"
  alt={product.name}
  style={{ height: '200px', objectFit: 'cover' }}
  onError={(e) => { e.target.onerror = null; e.target.src = "https://via.placeholder.com/200x200?text=No+Image"; }}
/>

              <div className="card-body">
                <h5>{product.name}</h5>
                <p>₹{product.price}</p>
                <p className="text-warning">
                  {product.stockQuantity > 0 ? `In Stock: ${product.stockQuantity}` : '❌ Out of Stock'}
                </p>
                <button
                  className="btn btn-warning w-100 text-dark fw-bold"
                  onClick={() => addToCart(product)}
                  disabled={product.stockQuantity === 0}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
        {displayed.length === 0 && (
          <p className="text-center text-muted">No products found.</p>
        )}
      </div>
    </div>
  );
};

export default Ind;
