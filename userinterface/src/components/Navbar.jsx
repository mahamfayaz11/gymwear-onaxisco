import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <header>
      {/* Top dark bar */}
      <div className="top-bar">
        <div className="logo">
          <Link to="/">ONAXISCO GYMWEAR</Link>
        </div>
      </div>

      {/* Main angled red navbar */}
      <nav className="main-nav">
  <ul>
    <li><Link to="/">HOME</Link></li>
    <li><Link to="/about-us">ABOUT</Link></li>
    <li><Link to="/shop">PRODUCTS</Link></li>
    <li><Link to="/contact-us">CONTACT</Link></li>
  </ul>
</nav>

    </header>
  );
};

export default Navbar;
