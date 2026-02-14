import React from "react";
import { Link } from "react-router-dom"; // ← Link import zaroori hai
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
  FaWhatsapp,
  FaGlobe,
} from "react-icons/fa";

const Footer = () => {
  const iconStyle = { color: "#f4b400", marginRight: "10px" };

  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Column 1: About */}
        <div className="footer-column about">
          <h3>ONAXISCO</h3>
          <p>Premium Gym Wear for Champions. Train hard and look amazing every day!</p>
          {/* Contact Info */}
          <div className="contact-info">
            <p><FaMapMarkerAlt style={iconStyle} /> Hajipura Road, Sialkot, Pakistan</p>
            <p><FaPhoneAlt style={iconStyle} /> +92 349 7229438</p>
            <p><FaEnvelope style={iconStyle} /> onaxisco@gmail.com</p>
            
          </div>
        </div>

        {/* Column 2: Navigation */}
        <div className="footer-column links">
          <h4>NAVIGATION</h4>
          <ul>
            <li><Link to="/">HOME</Link></li>
            <li><Link to="/shop">SHOP</Link></li>
            <li><Link to="/cart">CART</Link></li>
            <li><Link to="/contact-us">CONTACT US</Link></li>
            <li><Link to="/about-us">ABOUT US</Link></li>
          </ul>
        </div>

        {/* Column 3: Products & Company */}
        <div className="footer-column links">
          <h4>Products</h4>
          <ul>
            <li><a href="#">Web</a></li>
            <li><a href="#">App</a></li>
            <li><a href="#">Software</a></li>
            <li><a href="#">Ecommerce</a></li>
          </ul>
          <h4>COMPANY</h4>
          <ul>
            <li><a href="#">TERMS & CONDITIONS</a></li>
          </ul>
        </div>

        {/* Column 4: Follow & Subscribe */}
        <div className="footer-column follow">
          <h4>FOLLOW US</h4>
          <div className="social-icons">
            <a href="mailto:onaxisco@gmail.com"><FaEnvelope /></a>
            <a href="https://wa.me/923497229438" target="_blank" rel="noopener noreferrer"><FaWhatsapp /></a>
            <a href="https://www.instagram.com/onaxis_gymwear/" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
          </div>

          <h4>Subscribe</h4>
          <div className="subscribe">
            <div className="input-wrapper">
              <input type="email" placeholder="Enter email address" />
            </div>
            <button>Subscribe</button>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2025 GymWear. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
