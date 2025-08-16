import React from "react";
import heroImg from "../assets/yellow.webp";
import "./HeroSection.css";
import { Link } from "react-router-dom";

 function HeroSection() {
  return (
    <section className="hero-sec">
        <div className="hero">
      <div className="hero-left">
        <h1>
          TRENDY <br /><span>WINTER <br /></span> SALE.
        </h1>
        <button className="shop-btn"><Link to='/shop'>SHOP NOW</Link></button>
      </div>
      <div className="hero-right">
        <img src={heroImg} alt="Girl in yellow shirt" />
      </div>
      </div>
    </section>
  );
}

export default HeroSection;