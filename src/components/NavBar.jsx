// src/components/NavBar.jsx

import React from "react";
import { NavLink } from "react-router-dom";
import "./NavBar.css"; // Don't forget to create this CSS file!

function NavBar({ searchText, setSearchText }) {
  // Handler for the search input change
  const handleSearchChange = (event) => {
    setSearchText(event.target.value);
  };

  // Function to apply active styles using NavLink's built-in feature
  const getNavLinkClass = ({ isActive }) => {
    return isActive ? "nav-link active" : "nav-link";
  };

  return (
    <nav className="navbar">
      {/* Site Logo/Home Link */}
      <NavLink to="/" className="site-title">
        Niche Kicks
      </NavLink>

      <div className="nav-links">
        {/* All Shoes Link */}
        <NavLink to="/shoes" className={getNavLinkClass}>
          All Shoes
        </NavLink>

        {/* New Shoe Form Link */}
        <NavLink to="/shoes/new" className={getNavLinkClass}>
          Add New Shoe
        </NavLink>

        {/* Cart Link */}
        <NavLink to="/cart" className={getNavLinkClass}>
          Cart
        </NavLink>
      </div>

      {/* Search Bar (Receives state and setter from App.jsx) */}
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search by name or brand..."
          value={searchText}
          onChange={handleSearchChange}
        />
      </div>
    </nav>
  );
}

export default NavBar;