import React from "react";
import "./Sidebar.css";

const Sidebar = ({ setFilters }) => {
  const handleCategoryChange = (e) => {
    setFilters((prev) => ({ ...prev, category: e.target.value }));
  };

  const handleSortChange = (e) => {
    setFilters((prev) => ({ ...prev, sort: e.target.value }));
  };

  return (
    <div className="sidebar">
      <h2>Filters</h2>

      <div className="filter-group">
        <label>Category</label>
        <select onChange={handleCategoryChange}>
          <option value="all">All</option>
          <option value="men's clothing">Men's Clothing</option>
          <option value="women's clothing">Women's Clothing</option>
          <option value="electronics">Electronics</option>
          <option value="jewelery">Jewelery</option>
        </select>
      </div>

      <div className="filter-group">
        <label>Sort By</label>
        <select onChange={handleSortChange}>
          <option value="none">None</option>
          <option value="low-high">Price: Low to High</option>
          <option value="high-low">Price: High to Low</option>
          <option value="rating">Rating</option>
        </select>
      </div>
    </div>
  );
};

export default Sidebar;
