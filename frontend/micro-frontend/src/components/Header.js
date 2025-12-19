import React, { useState } from "react";
// REMOVE BrowserRouter from import
import { Link, useNavigate } from "react-router-dom";

import "../styles/header.css";

export default function Header() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const handleSearch = () => {
    if (search.trim() === "") return;  // prevent empty search
    navigate(`/home?search=${search}`);
  };

  return (
    <header className="header">
      
      {/* Logo */}
      <div className="header-logo" onClick={() => navigate("/home")}>
        MicroShop
      </div>

      {/* Search Bar */}
      <div className="header-search">
        <input 
          type="text" 
          placeholder="Search products" 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button onClick={handleSearch}>Search</button>
      </div>

      {/* Right Links */}
      <div className="header-right">
        <Link to="/profile">Hello, {localStorage.getItem("username")}</Link>
        <Link to="/orders">Orders</Link>
        <Link to="/home">Products</Link>
        <Link to="/cart">Cart 🛒</Link>
        <button className="logout-btn" onClick={logout}>Logout</button>
      </div>

    </header>
  );
}
