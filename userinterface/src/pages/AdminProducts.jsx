import React from "react";

const AdminProducts = () => {
  const products = [
    { id: 1, name: "Gym T-Shirt", price: 25 },
    { id: 2, name: "Gym Shorts", price: 30 },
  ];

  return (
    <div className="product-section" style={{ maxWidth: "800px", margin: "50px auto" }}>
      <h2>Manage Products</h2>
      <table style={{ width: "100%", marginTop: "20px", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th style={{ padding: "10px" }}>ID</th>
            <th>Name</th>
            <th>Price</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td style={{ padding: "10px" }}>{p.id}</td>
              <td>{p.name}</td>
              <td>${p.price}</td>
              <td>
                <button className="btn">Edit</button>
                <button className="btn" style={{ marginLeft: "10px", background: "#f44336" }}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminProducts;
