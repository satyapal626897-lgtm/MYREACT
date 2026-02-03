import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        
        <div className="footer-box">
          <h3>Paradise Stay</h3>
          <p>
            Experience luxury, comfort, and world-class hospitality.
            Your perfect stay begins with us.
          </p>
        </div>

    
        <div className="footer-box">
          <h3>Quick Links</h3>
          <ul>
            <li>Home</li>
            <li>About Us</li>
            <li>Rooms</li>
            <li>Contact</li>
          </ul>
        </div>

        
        <div className="footer-box">
          <h3>Our Services</h3>
          <ul>
            <li>Luxury Rooms</li>
            <li>In-Room Dining</li>
            <li>Spa & Wellness</li>
            <li>Airport Pickup</li>
          </ul>
        </div>

    
        <div className="footer-box">
          <h3>Contact Us</h3>
          <p>📍 New Delhi, India</p>
          <p>📞 +91 98765 43210</p>
          <p>✉️ info@paradisestay.com</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 Paradise Stay Hotel. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
