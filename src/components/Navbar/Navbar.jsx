import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

export default function Navbar({ onSearch, onPriceFilter }) {
  const [query, setQuery] = useState("");

  // ✅ Handle search button click
  const handleSearch = (e) => {
    e.preventDefault();

    if (!query.trim()) return;

    // Call parent filter
    onSearch(query);

    // ✅ Scroll to the matching product
    // We assume each product card has the product title inside <h3>
    setTimeout(() => {
      const products = document.querySelectorAll(".watch-card, .perfume-card");
      const searchTerm = query.toLowerCase();
      let found = false;

      for (let product of products) {
        const title = product.querySelector("h3")?.textContent?.toLowerCase();
        if (title && title.includes(searchTerm)) {
          product.scrollIntoView({ behavior: "smooth", block: "center" });
          product.classList.add("highlight-product"); // highlight match
          found = true;
          setTimeout(() => product.classList.remove("highlight-product"), 1500);
          break;
        }
      }

      if (!found) alert("No matching product found.");
    }, 300);
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark" id="Nav">
      <div className="container-fluid">
        <a className="navbar-brand text-white" href="#">
          <img src="/src/assets/logos.png" alt="" /> Time&Essence
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav mx-auto">
            <li className="nav-item">
              <a className="nav-link" href="#Nav">Home</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#about">About Us</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#watch">Watches</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#perfume">Perfumes</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#contact">Contact Us</a>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/register">Account</Link>
            </li>
          </ul>

          {/* ✅ Search & Filter */}
          <form className="d-flex" onSubmit={handleSearch}>
            <input
              className="form-control me-2"
              type="search"
              placeholder="Search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <select
              className="form-select me-2"
              onChange={(e) => onPriceFilter(e.target.value)}
            >
              <option value="All">All Prices</option>
              <option value="0-50">$0 - $50</option>
              <option value="50-100">$50 - $100</option>
              <option value="100+">$100+</option>
            </select>
            <button className="btn btn-outline-success" type="submit">
              Search
            </button>
          </form>
        </div>
      </div>
    </nav>
  );
}
