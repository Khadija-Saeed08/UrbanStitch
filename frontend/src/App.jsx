import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Checkout from "./pages/Checkout";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Products from "./components/Products"
import ProductDetails from "./components/ProductDetails";

function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/" element={<Home/>}/>
        <Route path="/category/:category/:subCategory" element={<Products />} />
        <Route path="/:category/:subCategory/:id" element={<ProductDetails />} />
      </Routes>
    </Router>
  );
}

export default App;
