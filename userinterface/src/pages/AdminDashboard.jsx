import React from "react";
import { Link } from "react-router-dom";

const AdminDashboard = () => {
  return (
    <div className="product-section" style={{ textAlign: "center" }}>
      <h2>Admin Dashboard</h2>
      <div style={{ display: "flex", justifyContent: "center", gap: "20px", marginTop: "30px" }}>
        <Link to="/admin/products"><button className="btn">Manage Products</button></Link>
        <Link to="/admin/orders"><button className="btn">Manage Orders</button></Link>
        <Link to="/admin/users"><button className="btn">Manage Users</button></Link>
      </div>
    </div>
  );
};

export default AdminDashboard;
