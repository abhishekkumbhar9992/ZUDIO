// src/App.js
import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { useState } from 'react';
import Navbar from './Component/Navbar';
import Home from './pages/Home';
import Mens from './pages/Mens';
import Womens from './pages/Womens';
import Contact from './pages/Contact';
import Cart from './pages/Cart';
import Footer from './Component/Footer';


function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    const item = cart.find(item => product.id === item.id);
    if (item !== undefined) {
      item.quantity++;
    } else {
      product.quantity = 1;
      setCart(cart.concat(product));
    }
    alert("Added to Cart.")
  };


  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home cart={cart} addToCart={addToCart} />} />
        <Route path="/mens" element={<Mens cart={cart} addToCart={addToCart} />} />
        <Route path="/womens" element={<Womens cart={cart} addToCart={addToCart} />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/cart" element={<Cart cart={cart} setCart={setCart} />} />
        
      </Routes>
      <Footer />
    </Router>

  );
}

export default App;
