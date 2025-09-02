import './App.css';
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Ind from './component/Ind';
import Cart from './component/Cart';
import Wishlist from './component/Wishlist';
import Payment from './component/Payment';
import History from './component/History';
import Home from './component/Home';
import Login from './component/Login';
import Register from './component/Register';
function App() {
     const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Check localStorage on load
  useEffect(() => {
    const user = localStorage.getItem('user');
    if (user) setIsLoggedIn(true);
  }, []);

  return (
    <Router>
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Home />} />
        <Route
          path="/login"
          element={
            isLoggedIn ? <Navigate to="/index" /> : <Login onLogin={() => setIsLoggedIn(true)} />
          }
        />
        <Route
          path="/register"
          element={
            isLoggedIn ? <Navigate to="/index" /> : <Register />
          }
        />

        {/* Protected routes */}
        <Route path="/index" element={isLoggedIn ? <Ind /> : <Navigate to="/login" />} />
        <Route path="/cart" element={isLoggedIn ? <Cart /> : <Navigate to="/login" />} />
        <Route path="/wishlist" element={isLoggedIn ? <Wishlist /> : <Navigate to="/login" />} />
        <Route path="/payment" element={isLoggedIn ? <Payment /> : <Navigate to="/login" />} />
        <Route path="/history" element={isLoggedIn ? <History /> : <Navigate to="/login" />} />

        {/* Fallback route */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
