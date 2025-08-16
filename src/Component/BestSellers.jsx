import React, { useState } from "react";
import "./BestSellers.css";
import dress from "../assets/code.webp";
import sneakers from "../assets/headphones-with-minimalist-monochrome-background.webp";
import nightstand from "../assets/managing-smart-speakers-concept.webp";
import mirror from "../assets/hero.webp";

 function BestSellers() {

  const products = [
    {
      title: "T-shirt",
      price: 3665,
      oldPrice: 3999,
      image: dress,
      description: "Programming Humor Shirts Funny Programming Focus T-Shirt with Coding Headphones",
      isNew: true,
      discount: 8,
      colors: ["#000", "#fff", "#ff0000"],
      reviews: 120,
      rating: 4
    },
    {
      title: "Headphones",
      price: 4499,
      oldPrice: 4999,
      image: sneakers,
      description: "Cosmic Byte Hades 2.4Ghz Wireless + Bluetooth Headphone, 20ms Latency, 100Hrs Battery Life..,",
      isNew: false,
      discount: 10,
      colors: ["#000", "#666", "#ccc"],
      reviews: 85,
      rating: 5
    },
    {
      title: "Essentials",
      price: 12999,
      oldPrice: 14299,
      image: nightstand,
      description: "The Setup: Building a Great Home Entertainment System buy n enjoy",
      isNew: true,
      discount: 9,
      colors: ["#ffcc00", "#000", "#fff"],
      reviews: 45,
      rating: 4
    },
    {
      title: "Stylish Jacket",
      price: 889,
      oldPrice: 1299,
      image: mirror,
      description: "Fashionable rock stylish girl with trendy sunglasses in fashion leather jacket and cool..,",
      isNew: false,
      discount: 32,
      colors: ["#000", "brown", "grey"],
      reviews: 65,
      rating: 3
    }
  ];

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <span key={i} style={{ color: i <= rating ? "#ffc107" : "#e4e5e9" }}>
          ★
        </span>
      );
    }
    return stars;
  };

  return (
    <section>
      <div className="best-title">BEST SELLERS</div>
      <div className="best-products">
        {products.map((product, index) => (
          <div key={index} className="best-products-cards">
            <div className="best-image">
              {product.isNew && <span className="best-badge new-one">NEW</span>}
              {product.discount && (
                <span className="best-badge best-discount">-{product.discount}%</span>
              )}
              <img src={product.image} alt={product.title} />
            </div>

            <div className="best-product-info">
              <div className="best-rating">
                {renderStars(product.rating)}{" "}
                <span className="bs-reviews">({product.reviews})</span>
              </div>

              <h3 className="bs-product-title">{product.title}</h3>

              <p className="bs-product-price">
                <span className="bs-current">₹{product.price.toFixed(2)}</span>
              </p>

              <button className="bs-add-cart">
                Add to Cart
              </button>

              <button className="bs-see-all">
                See Reviews
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default BestSellers;
