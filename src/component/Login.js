import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const account = JSON.parse(localStorage.getItem('account'));

    if (account && account.email === email && account.pass === pass) {
      alert('Login successful!');
      localStorage.setItem("user", JSON.stringify(account)); // session user
      onLogin(); // notify App.js
      navigate('/index');
    } else {
      alert('Invalid credentials!');
    }
  };

  return (
    <div className="container mt-5 text-warning">
      <h2 className="text-center mb-4">Login</h2>
      <form className="bg-dark p-4 rounded border border-warning" onSubmit={handleLogin}>
        <div className="mb-3">
          <label>Email</label>
          <input
            type="email"
            className="form-control bg-black text-warning border-warning"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="mb-3">
          <label>Password</label>
          <input
            type="password"
            className="form-control bg-black text-warning border-warning"
            value={pass}
            onChange={(e) => setPass(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="btn btn-warning w-100">Login</button>
      </form>
    </div>
  );
}
