// src/Page/About.jsx
import React from "react";
import "./About.css";

const About = () => {
  return (
    <div className="about-container">
      <div className="about-content">
        <h1>About Trendify</h1>
        <p>
          Welcome to <strong>Trendify</strong> — your one-stop destination for
          fashion, gadgets, home essentials, and decoration products. We are
          committed to bringing you the latest trends at unbeatable prices.
        </p>

        <h2>Our Mission</h2>
        <p>
          At Trendify, we believe shopping should be fun, easy, and stylish. Our
          mission is to provide high-quality products that enhance your
          lifestyle while keeping up with the latest fashion and technology
          trends.
        </p>

        <h2>Why Choose Us?</h2>
        <ul>
          <li>✔ Premium quality products</li>
          <li>✔ Affordable prices</li>
          <li>✔ Fast & reliable delivery</li>
          <li>✔ 24/7 customer support</li>
        </ul>

        <h2>Our Promise</h2>
        <p>
          We work with trusted suppliers and perform quality checks on every
          item before it reaches your doorstep. Your satisfaction is our top
          priority — because at Trendify, <em>trends meet trust</em>.
        </p>
      </div>
    </div>
  );
};

export default About;
