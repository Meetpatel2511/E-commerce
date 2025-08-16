import React from "react";
import "./Navbar.css";
import { Link } from "react-router-dom";

 function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo"><Link to="/"><span>BEL</span>VIA</Link></div>
      <ul>
        <li><Link to="/">HOME</Link></li>
        <li><Link to="/shop">SHOP</Link></li>
         <li><Link to="/about">ABOUT</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;