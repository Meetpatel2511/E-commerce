import React from "react";
import "./Categories.css";
import { FaTshirt } from "react-icons/fa";
import { CiMobile3 } from "react-icons/ci";
import { GiSofa,GiPaintedPottery } from "react-icons/gi";

 function Categories() {
  const categories = [
    { name: "FASHION", color: "#ff2c2c", icon: <FaTshirt /> },
    { name: "GADGETS", color: "#005bff", icon: <CiMobile3/> },
    { name: "HOME", color: "#ffb300", icon: <GiSofa/> },
    { name: "DECOR", color: "#00b86b", icon: <GiPaintedPottery /> },
  ];

  return (
    <section className="categories">
      <h4>FEATURED CATEGORIES</h4>
      <div className="cat-products">
        {categories.map((cat, index) => (
          <div
            key={index}
            className="cat-card"
            style={{ backgroundColor: cat.color }}
          >
            <div className="cat-icon">{cat.icon}</div>
            <p>{cat.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Categories;