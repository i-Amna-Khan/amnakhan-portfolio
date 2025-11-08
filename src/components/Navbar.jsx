import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css"

export default function Navbar() {
  return (
    <div className="nav-bar">
      <nav className="menu-bar">
        <ul style={{ display: "flex", gap: "20px",}}>
          <li>
            <Link className="nav-link" to="/">Home</Link>
          </li>
          <li>
            <Link className="nav-link" to="/blogs">Blogs</Link>
          </li>
          <li>
            <Link className="nav-link" to="/about">About</Link>
          </li>
          <li>
            <Link className="nav-link" to="/contact">Contact</Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}
