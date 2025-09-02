import React, { useState } from 'react';
import products from '../products.json';
import { useNavigate } from 'react-router-dom';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', pass: '' });
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem('account', JSON.stringify(form)); 
    alert('Registration successful!');
    navigate('/login');
  };

  return (
    <div className="container mt-5 text-warning">
      <h2 className="text-center mb-4">Register</h2>
      <form className="bg-dark p-4 rounded border border-warning" onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Name</label>
          <input
            type="text"
            className="form-control bg-black text-warning border-warning"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
        </div>
        <div className="mb-3">
          <label>Email</label>
          <input
            type="email"
            className="form-control bg-black text-warning border-warning"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
        </div>
        <div className="mb-3">
          <label>Password</label>
          <input
            type="password"
            className="form-control bg-black text-warning border-warning"
            value={form.pass}
            onChange={(e) => setForm({ ...form, pass: e.target.value })}
            required
          />
        </div>
        <button type="submit" className="btn btn-warning w-100">Register</button>
      </form>
    </div>
  );
}
