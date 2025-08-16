import React from "react";
import "./Footer.css";

 function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-col">
          <h3>TRENDIFY</h3>
          <p>Bringing you the latest trends in <br /> fashion, gadgets, home & decor.</p>
        </div>
        <div className="footer-col">
          <h4>Company</h4>
          <ul>
            <li>About Us</li>
            <li>Careers</li>
            <li>Press</li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Support</h4>
          <ul>
            <li>Contact</li>
            <li>FAQs</li>
            <li>Shipping & Returns</li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Newsletter</h4>
          <input type="email" placeholder="Your email" />
          <button>Subscribe</button>
        </div>
      </div>
      <div className="footer-bottom">
        © 2025 Trendify. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;