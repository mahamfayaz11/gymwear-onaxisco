import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const Cart = () => {
  const location = useLocation();
  const navigate = useNavigate(); // For checkout navigation
  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem("cartItems");
    return saved ? JSON.parse(saved) : [];
  });

  // Add new product from Shop page
  useEffect(() => {
    if (location.state?.product) {
      const product = location.state.product;
      setCartItems((prev) => {
        const exists = prev.find((item) => item.id === product.id);
        if (exists) {
          return prev;
        } else {
          return [...prev, { ...product, quantity: 1 }];
        }
      });
    }
  }, [location.state]);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);

  // Update quantity
  const handleQuantityChange = (id, value) => {
    if (value < 1) value = 1;
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: parseInt(value) } : item
      )
    );
  };

  // Remove product from cart
  const handleRemove = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const getTotal = () =>
    cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  // Proceed to Checkout
  const handleCheckout = () => {
    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }
    navigate("/checkout", { state: { cartItems } });
  };

  return (
    <div className="product-section cart-container">
      <h2 className="section-title">Shopping Cart</h2>

      {cartItems.length === 0 ? (
        <p className="cart-empty">Your cart is empty</p>
      ) : (
        <div className="cart-table-wrapper">
          <table className="cart-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Total</th>
                <th>Remove</th>
              </tr>
            </thead>
            <tbody>
              {cartItems.map((item) => (
                <tr key={item.id}>
                  <td className="cart-product">
                    <img src={item.image} alt={item.name} className="cart-img" />
                    {item.name}
                  </td>
                  <td>${item.price}</td>
                  <td>
                    <input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(e) =>
                        handleQuantityChange(item.id, e.target.value)
                      }
                      className="quantity-input"
                    />
                  </td>
                  <td>${item.price * item.quantity}</td>
                  <td>
                    <button
                      className="btn remove-btn"
                      onClick={() => handleRemove(item.id)}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <h3 style={{ color: "#f4b400", marginTop: "20px" }}>Total: ${getTotal()}</h3>
      <button className="btn checkout-btn" onClick={handleCheckout}>
        Proceed to Checkout
      </button>
    </div>
  );
};

export default Cart;
