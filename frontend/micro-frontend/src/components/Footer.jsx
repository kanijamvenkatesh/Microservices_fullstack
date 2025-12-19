import React from "react";
import "../styles/footer.css";

export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-section">
          <h3>MicroShop</h3>
          <p>Your trusted online shopping platform.</p>
        </div>

        <div className="footer-section">
          <h4>Contact</h4>
          <p>📞 Phone: +91 9182121892</p>
          <p>📧 Email: venky.microshop@gmail.com</p>
          <p>📍 Location: Bangalore, India</p>
        </div>

        <div className="footer-section">
          <h4>Follow Us</h4>
          <div className="social-icons">
            <a href="https://www.instagram.com/she_call_me_wastepellow_175"><i className="fab fa-facebook"></i></a>
            <a href="https://www.instagram.com/she_call_me_wastepellow_175"><i className="fab fa-instagram"></i></a>
            <a href="https://www.instagram.com/she_call_me_wastepellow_175"><i className="fab fa-twitter"></i></a>
            <a href="https://www.instagram.com/she_call_me_wastepellow_175"><i className="fab fa-youtube"></i></a>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2025 MicroShop. All rights reserved.</p>
      </div>

    </footer>
  );
}
