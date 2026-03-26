import React from "react";
import "./LandingPage.css";
import { motion } from "framer-motion";

const products = [
  { id: 1, name: "Shoes", price: "$50" },
  { id: 2, name: "Watch", price: "$120" },
  { id: 3, name: "Headphones", price: "$80" },
];

const LandingPage = () => {
  return (
    <div className="landing">
      <header className="navbar">
        <h2>ShopEase</h2>
        <div>Cart 🛒</div>
      </header>

      <section className="hero">
        <h1>Welcome to Your Store</h1>
        <p>Best Deals Everyday</p>
      </section>

      <section className="products">
        {products.map((item) => (
          <motion.div
            className="card"
            key={item.id}
            whileHover={{ scale: 1.1 }}
          >
            <h3>{item.name}</h3>
            <p>{item.price}</p>
            <button>Add to Cart</button>
          </motion.div>
        ))}
      </section>
    </div>
  );
};

export default LandingPage;