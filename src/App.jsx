import React from "react";
import Cart from "./components/Cart/cart";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <Cart
        title="UltraBook Pro X"
        description="Cutting-edge performance with Intel Core i9, 32GB RAM, and a 1TB SSD in a sleek, lightweight design."
        imgSrc="https://images.unsplash.com/photo-1544237526-cae15a57ed1e?crop=entropy&cs=srgb&fm=jpg"
        altText="Premium Laptop"
        category="High-Performance Laptop"
        features={["4K Display", "16-Hour Battery", "Thunderbolt 4"]}
      />

      <Cart
        title="Apple MacBook Air"
        description="Lightweight design with Apple M2 chip, 16GB RAM, and 512GB SSD for fast and smooth performance."
        imgSrc="https://images.unsplash.com/photo-1544237526-cae15a57ed1e?crop=entropy&cs=srgb&fm=jpg"
        altText="Apple Laptop"
        category="Lightweight Laptop"
        features={["Retina Display", "18-Hour Battery", "M2 Chip"]}
      />
    </div>
  );
}

export default App;
