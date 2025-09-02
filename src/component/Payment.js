import React, { useEffect, useState } from 'react';
import products from '../products.json';
import { useNavigate } from 'react-router-dom';

export default function Payment() {
  const [product, setProduct] = useState(null);
  const [method, setMethod] = useState("UPI");
  const [form, setForm] = useState({});
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const selected = JSON.parse(localStorage.getItem("selectedProduct"));
    setProduct(selected);
  }, []);

  const handlePay = () => {
    if (!formValid()) {
      alert("Please fill all required fields.");
      return;
    }

    // reduce stock in localStorage
    const all = JSON.parse(localStorage.getItem("productsDB")) || [];
    const updated = all.map(p => {
      if (p._id === product._id && p.stockQuantity > 0) {
        return { ...p, stockQuantity: p.stockQuantity - 1 };
      }
      return p;
    });
    localStorage.setItem("productsDB", JSON.stringify(updated));

    // remove from cart
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart = cart.filter(p => p._id !== product._id);
    localStorage.setItem("cart", JSON.stringify(cart));

    const history = JSON.parse(localStorage.getItem("orderHistory")) || [];
const newOrder = {
  ...product,
  date: new Date().toLocaleString()
};
localStorage.setItem("orderHistory", JSON.stringify([...history, newOrder]));


    setSuccess(true);
    setTimeout(() => {
      navigate("/index");
    }, 2000);
  };

  const formValid = () => {
    if (method === "UPI") return form.upi?.trim();
    if (method === "Card") return form.card?.trim() && form.exp?.trim() && form.cvv?.trim();
    if (method === "NetBanking") return form.bank?.trim();
    return false;
  };

  return (
    <div className="container p-4 text-warning" style={{ background: "#000", minHeight: "100vh" }}>
      <h2 className="text-center mb-4">🧾 Payment Page</h2>

      {success ? (
        <div className="text-center mt-5">
          <h3 className="text-success">✅ Payment Successful!</h3>
          <p className="text-light">Redirecting to orders...</p>
        </div>
      ) : product ? (
        <div className="row justify-content-center">
          <div className="col-md-6 bg-dark p-4 rounded border border-warning">
            <img
              src={product.img}
              alt={product.name}
              className="img-fluid mb-3 rounded"
              style={{ height: 200, objectFit: "cover", width: "100%" }}
            />
            <h4>{product.name}</h4>
            <p>Price: ₹{product.price}</p>

            <div className="mb-3">
              <label>Select Payment Method:</label>
              <select
                className="form-select bg-black text-warning border-warning"
                value={method}
                onChange={(e) => setMethod(e.target.value)}
              >
                <option value="UPI">UPI</option>
                <option value="Card">Credit/Debit Card</option>
                <option value="NetBanking">Net Banking</option>
              </select>
            </div>

            {/* UPI */}
            {method === "UPI" && (
              <div className="mb-3">
                <label>UPI ID:</label>
                <input
                  type="text"
                  className="form-control bg-black text-warning border-warning"
                  placeholder="example@upi"
                  value={form.upi || ""}
                  onChange={(e) => setForm({ ...form, upi: e.target.value })}
                />
              </div>
            )}

            {/* CARD */}
            {method === "Card" && (
              <>
                <div className="mb-3">
                  <label>Card Number:</label>
                  <input
                    type="text"
                    className="form-control bg-black text-warning border-warning"
                    placeholder="xxxx-xxxx-xxxx-xxxx"
                    value={form.card || ""}
                    onChange={(e) => setForm({ ...form, card: e.target.value })}
                  />
                </div>
                <div className="row">
                  <div className="col">
                    <label>Expiry:</label>
                    <input
                      type="text"
                      className="form-control bg-black text-warning border-warning"
                      placeholder="MM/YY"
                      value={form.exp || ""}
                      onChange={(e) => setForm({ ...form, exp: e.target.value })}
                    />
                  </div>
                  <div className="col">
                    <label>CVV:</label>
                    <input
                      type="password"
                      className="form-control bg-black text-warning border-warning"
                      placeholder="***"
                      value={form.cvv || ""}
                      onChange={(e) => setForm({ ...form, cvv: e.target.value })}
                    />
                  </div>
                </div>
              </>
            )}

            {/* NetBanking */}
            {method === "NetBanking" && (
              <div className="mb-3">
                <label>Select Bank:</label>
                <select
                  className="form-select bg-black text-warning border-warning"
                  value={form.bank || ""}
                  onChange={(e) => setForm({ ...form, bank: e.target.value })}
                >
                  <option value="">-- Select Bank --</option>
                  <option value="SBI">SBI</option>
                  <option value="HDFC">HDFC</option>
                  <option value="ICICI">ICICI</option>
                  <option value="Axis">Axis Bank</option>
                </select>
              </div>
            )}

            <button className="btn btn-warning mt-3 w-100 fw-bold" onClick={handlePay}>
              Pay ₹{product.price}
            </button>
          </div>
        </div>
      ) : (
        <p className="text-center text-light">No product selected.</p>
      )}
    </div>
  );
}
