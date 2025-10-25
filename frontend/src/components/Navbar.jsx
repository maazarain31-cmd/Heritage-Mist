import React from "react";
import { Link } from "react-router-dom";
import { FaShoppingBag, FaSearch } from "react-icons/fa";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-left">
        <Link to="/" className="logo">Heritage Mist</Link>
      </div>
      <div className="nav-center">
        <Link to="/">Home</Link>
        <Link to="/order">Order</Link>
        <Link to="/track">Tracking Info</Link>
      </div>
      <div className="nav-right">
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
        <FaSearch className="icon" />
        <FaShoppingBag className="icon" />
      </div>
    </nav>
  );
}
