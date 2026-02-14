import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

// Sample country list
const countries = [
  "United States", "United Kingdom", "Canada", "Australia", "Germany",
  "France", "Pakistan", "India", "China", "Japan", "Brazil", "South Africa",
  "Mexico", "Russia", "Italy", "Spain", "Netherlands", "Sweden", "Norway",
  "New Zealand", "Singapore", "Malaysia", "Thailand", "Egypt"
];

const Checkout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const cartItems = location.state?.cartItems || [];

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    mobile: "",
    country: "",
    city: "",
    securityCode: "",
    paymentType: "",
    cardNumber: "",
    expiryDate: "",
    cvv: ""
  });

  const getTotal = () =>
    cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    let orderInfo = `
Order Placed!
Name: ${formData.fullName}
Email: ${formData.email}
Mobile: ${formData.mobile}
Country: ${formData.country}
City: ${formData.city}
Payment: ${formData.paymentType}
Security Code: ${formData.securityCode}
Total: $${getTotal()}
`;

    if (formData.paymentType === "Online Payment") {
      orderInfo += `
Card Number: ${formData.cardNumber}
Expiry Date: ${formData.expiryDate}
CVV: ${formData.cvv}
`;
    }

    alert(orderInfo);
    localStorage.removeItem("cartItems");
    navigate("/");
  };

  return (
    <div className="checkout-container">
      <h2>Checkout</h2>
      <h3 style={{ color: "#f4b400", marginBottom: "15px" }}>Total: ${getTotal()}</h3>

      <form className="checkout-form" onSubmit={handlePlaceOrder}>
        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          value={formData.fullName}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="mobile"
          placeholder="Mobile Number"
          value={formData.mobile}
          onChange={handleChange}
          required
        />
        <select
          name="country"
          value={formData.country}
          onChange={handleChange}
          required
        >
          <option value="">Select Country</option>
          {countries.map((country) => (
            <option key={country} value={country}>{country}</option>
          ))}
        </select>
        <input
          type="text"
          name="city"
          placeholder="City"
          value={formData.city}
          onChange={handleChange}
          required
        />
        

        <select
          name="paymentType"
          value={formData.paymentType}
          onChange={handleChange}
          required
        >
          <option value="">Select Payment Type</option>
          <option value="Online Payment">Online Payment</option>
          <option value="Cash on Delivery">Cash on Delivery</option>
        </select>

        {formData.paymentType === "Online Payment" && (
          <>
            <input
              type="text"
              name="cardNumber"
              placeholder="Card Number"
              value={formData.cardNumber}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="expiryDate"
              placeholder="Expiry Date (MM/YY)"
              value={formData.expiryDate}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="cvv"
              placeholder="CVV"
              value={formData.cvv}
              onChange={handleChange}
              required
            />
            <p style={{ color: "#f4b400", fontSize: "14px" }}>
              You will be redirected to the payment gateway after placing the order.
            </p>
          </>
        )}

        <button type="submit" className="place-order-btn">
          Place Order
        </button>
      </form>
    </div>
  );
};

export default Checkout;



