import React, { useEffect, useState } from 'react';
import jsPDF from 'jspdf';

const History = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const latest = JSON.parse(localStorage.getItem("payment"));
    if (latest) {
      const history = JSON.parse(localStorage.getItem("orderHistory")) || [];
      const newOrder = {
        ...latest,
        date: new Date().toLocaleString(),
      };
      history.push(newOrder);
      localStorage.setItem("orderHistory", JSON.stringify(history));
      localStorage.removeItem("payment");
    }

    const stored = JSON.parse(localStorage.getItem("orderHistory")) || [];
    setOrders(stored);
  }, []);

  const generatePDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text("Fortuna - Order History Receipt", 10, 20);

    let y = 30;
    orders.forEach((item, index) => {
      doc.setFontSize(12);
      doc.text(`• ${item.name} - ₹${item.price} - ${item.date}`, 10, y);
      y += 10;
      if (y > 270) {
        doc.addPage();
        y = 20;
      }
    });

    doc.save("order-history.pdf");
  };

  return (
    <div className="container mt-5 text-warning">
      <h2 className="text-center mb-4">🧾 Order History</h2>

      <div className="text-center mb-4">
        <button onClick={generatePDF} className="btn btn-warning text-dark fw-bold">
          Download as PDF
        </button>
      </div>

      {orders.length === 0 ? (
        <p className="text-center">No previous orders found.</p>
      ) : (
        <div className="row">
          {orders.map((item, index) => (
            <div className="col-md-4 mb-4" key={index}>
              <div className="card bg-dark text-warning border-warning">
                <img
                  src={item.img}
                  alt={item.name}
                  className="card-img-top"
                  style={{ height: 200, objectFit: 'cover' }}
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/300x200?text=Image+Not+Found';
                  }}
                />
                <div className="card-body">
                  <h5>{item.name}</h5>
                  <p>₹{item.price}</p>
                  <p className="small">🕒 {item.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default History;
