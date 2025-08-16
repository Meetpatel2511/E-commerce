import React, { useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import ProductCard from "./ProductCard";
import "./Shop.css";

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [filters, setFilters] = useState({ category: "all", sort: "none" });
  const [searchs, setsearchs] = useState("");

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setFilteredProducts(data);
      });
  }, []);

  useEffect(() => {
    let updated = [...products];

    // Filter by category
    if (filters.category !== "all") {
      updated = updated.filter(
        (p) => p.category.toLowerCase() === filters.category.toLowerCase()
      );
    }

    // Search filter
    if (searchs.trim() !== "") {
      updated = updated.filter((p) =>
        p.title.toLowerCase().includes(searchs.toLowerCase())
      );
    }

    // Sort products
    if (filters.sort === "low-high") {
      updated.sort((a, b) => a.price - b.price);
    } else if (filters.sort === "high-low") {
      updated.sort((a, b) => b.price - a.price);
    } else if (filters.sort === "rating") {
      updated.sort((a, b) => b.rating.rate - a.rating.rate);
    }

    setFilteredProducts(updated);
  }, [filters, products, searchs]);

  return (
    <div className="shop-container">
      <Sidebar setFilters={setFilters} />

      <div className="shop-main">
        {/* Search Bar */}
        <div className="shop-search">
          <input
            type="text"
            placeholder="Search products..."
            value={searchs}
            onChange={(e) => setsearchs(e.target.value)}
          />
        </div>

        
        <div className="display-products">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <p className="no-results">No products found.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Shop;
