// NOTE: Uses MemoryRouter to isolate internal routing from
// the showcase app's BrowserRouter context.
import React from "react";
import { MemoryRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./Home.jsx";
import Products from "./Products.jsx";
import ProductDetails from "./ProductDetails.jsx";
import "./styles.css";

export default function ProductStore() {
  return (
    <MemoryRouter>
      <nav className="ps-navbar">
        <Link to="/" className="ps-nav-link">
          Home
        </Link>{" "}
        <Link to="/products" className="ps-nav-link">
          Products
        </Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:productId" element={<ProductDetails />} />
      </Routes>
    </MemoryRouter>
  );
}
