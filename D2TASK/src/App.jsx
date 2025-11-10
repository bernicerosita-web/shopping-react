import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Product from "./pages/Product";
import Cart from "./pages/Cart";
import Finalpayment from "./pages/Finalpayment";

function App() {
  const [cart, setCart] = useState([]);
  function addToCart(item) {
    setCart([...cart, item]);
  }
  function removeFromCart(index) {
    const updatedCart = cart.filter((_, i) => i !== index);
    setCart(updatedCart);
  }
  return (
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/product/:name"
          element={<Product addToCart={addToCart} />}
        />
        <Route
          path="/cart"
          element={<Cart cart={cart} removeFromCart={removeFromCart} />}
        />
        <Route path="/finalpayment" element={<Finalpayment cart={cart} />} />
      </Routes>
  );
}

export default App;
