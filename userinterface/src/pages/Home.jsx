import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL;

const heroImages = [
  { src: "/images/maham4.jpg", title: "Wrist Wraps" },
  { src: "/images/maham5.jpg", title: "Lifting Straps" },
  { src: "/images/maham5.jpg", title: "Gym Wear" }
];

const Home = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  // Hero slider
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex(prev =>
        prev === heroImages.length - 1 ? 0 : prev + 1
      );
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  // Fetch products
  useEffect(() => {
  fetch("http://localhost:4000/api/products")
    .then(res => res.json())
    .then(data => setProducts(data))
    .catch(err => console.log(err));
}, []);


  return (
    <div className="home-container">

      {/* HERO SECTION */}
      <section className="hero-two-col">
        <div className="hero-left">
          <h1 className="hero-title">Elevate Your Fitness Style</h1>
          <p className="hero-subtitle">
            Premium gym wear & accessories for champions
          </p>
          <button className="hero-btn" onClick={() => navigate("/shop")}>
            Shop Now
          </button>
        </div>

        <div className="hero-right">
          {heroImages.map((item, index) => (
            <div
              key={index}
              className={`hero-img-wrapper ${
                index === currentIndex ? "active" : ""
              }`}
            >
              <img
                src={item.src}
                alt={item.title}
                className="hero-img"
              />

              {index === currentIndex && (
                <div className="hero-img-title-center">
                  {item.title}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* PRODUCTS SECTION */}
      <section className="product-section">
        <h2 className="section-title">Our Products</h2>

        <div className="product-grid">
          {products.map(product =>
            product.images.map((img, index) => (
              <div className="product-card" key={product._id + index}>
                <div className="product-img-wrap">
                 <img
  src={`http://localhost:4000/uploads/${img}`}
  alt={product.name}
/>
                </div>

                <div className="product-info">
                  <h3>{product.name}</h3>
                </div>
              </div>
            ))
          )}
        </div>
      </section>

    </div>
  );
};

export default Home;
