import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import ProductCard from "../components/ProductCard";

// Products
const products = [
  { id: 1, name: "Gym T-Shirt", price: 25, image: "/images/product1.jpg", category: "Clothes" },
  { id: 2, name: "Gym Shorts", price: 30, image: "/images/product2.jpg", category: "Clothes" },
  { id: 3, name: "Gym Shoes", price: 75, image: "/images/product3.jpg", category: "Shoes" },
  { id: 4, name: "Gym Gloves", price: 20, image: "/images/product4.jpg", category: "Accessories" },
  { id: 5, name: "Gym Hoodie", price: 50, image: "/images/product5.jpg", category: "Clothes" },
  { id: 6, name: "Wrist Wraps", price: 18, image: "/images/product6.jpg", category: "Accessories" },
  { id: 7, name: "Running Shoes", price: 85, image: "/images/product7.jpg", category: "Shoes" },
  { id: 8, name: "Tank Top", price: 28, image: "/images/product8.jpg", category: "Clothes" },
];

// Categories
const categories = ["All", "Clothes"];

const Shop = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const navigate = useNavigate();

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((item) => item.category === selectedCategory);

  const handleAddToCart = (product) => {
    // Navigate to cart and pass product
    navigate("/cart", { state: { product } });
  };

  return (
    <div className="shop-container">
      <h2 className="shop-heading">Shop All Products</h2>

      {/* Category Buttons */}
      <div className="category-container">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`category-btn ${selectedCategory === cat ? "active-category" : ""}`}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="product-grid">
        {filteredProducts.map((product) => (
          <div key={product.id} className="product-card">
            <img src={product.image} alt={product.name} />
            <div className="product-info">
              <h4>{product.name}</h4>
              <p className="price">${product.price}</p>
              <button className="btn" onClick={() => handleAddToCart(product)}>
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Shop;
