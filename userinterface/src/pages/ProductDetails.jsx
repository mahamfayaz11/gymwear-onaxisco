import React from "react";
import { useParams } from "react-router-dom";

// Dummy products (replace with API)
const products = [
  { id: 1, name: "Gym T-Shirt", price: 25, image: "/images/product1.jpg", description: "High-quality cotton T-shirt" },
  { id: 2, name: "Gym Shorts", price: 30, image: "/images/product2.jpg", description: "Comfortable gym shorts" },
  { id: 3, name: "Gym Shoes", price: 75, image: "/images/product3.jpg", description: "Lightweight training shoes" },
];

const ProductDetails = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id));

  if (!product) return <h2 style={{ textAlign: "center", marginTop: "50px" }}>Product Not Found</h2>;

  return (
    <div className="product-section" style={{ maxWidth: "900px", margin: "50px auto" }}>
      <img src={product.image} alt={product.name} style={{ width: "100%", maxHeight: "500px", objectFit: "cover", borderRadius: "10px" }} />
      <h2 style={{ marginTop: "20px" }}>{product.name}</h2>
      <p className="price">${product.price}</p>
      <p>{product.description}</p>
      <button className="btn">Add to Cart</button>
    </div>
  );
};

export default ProductDetails;
