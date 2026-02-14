import React from "react";

const AdminOrders = () => {
  const orders = [
    { id: 1, user: "John Doe", total: 100, status: "Pending" },
    { id: 2, user: "Jane Smith", total: 75, status: "Delivered" },
  ];

  return (
    <div className="product-section" style={{ maxWidth: "800px", margin: "50px auto" }}>
      <h2>Manage Orders</h2>
      <table style={{ width: "100%", marginTop: "20px", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th style={{ padding: "10px" }}>Order ID</th>
            <th>User</th>
            <th>Total</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id}>
              <td style={{ padding: "10px" }}>{order.id}</td>
              <td>{order.user}</td>
              <td>${order.total}</td>
              <td>{order.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminOrders;
