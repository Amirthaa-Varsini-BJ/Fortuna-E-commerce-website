// Home.js
import React, { useEffect, useState } from "react";
import "./Home.css";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    const sections = document.querySelectorAll(".fade-in");

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.3 }
    );

    sections.forEach(section => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const toggleMode = () => setDarkMode(!darkMode);

  return (
    <div className={`home-container ${darkMode ? "dark" : "light"}`}>
      <div className="header">
        <div className="logo">Fortuna<span className="cursor">|</span></div>
        <div className="nav-buttons">
          <button onClick={() => navigate("/login")}>Sign In</button>
          <button onClick={() => navigate("/register")}>Sign Up</button>
          <button onClick={() => alert("Contact us at support@fortuna.com")}>
            Contact Us
          </button>
          <button onClick={toggleMode}>🌗 Toggle Mode</button>
        </div>
      </div>

      <div className="video-wrapper">
        <video className="bg-video" autoPlay muted loop>
          <source src="bg.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="overlay"></div>
      </div>

      <div className="home-content">
        <div className="split-content">
          <div className="mission-block fade-in">
            <h1>Our <span>Mission</span></h1>
            <p>To empower every shopper by delivering seamless and satisfying online experiences with quality and elegance.</p>
          </div>
          <div className="vision-block fade-in">
            <h1>Our <span>Vision</span></h1>
            <p>To be the most trusted and customer-centric ecommerce platform globally.</p>
          </div>
        </div>
      </div>

      <div className="footer">
        Need help? <span onClick={() => alert("Contact: support@fortuna.com")}>Contact Us</span>
      </div>
    </div>
  );
}
