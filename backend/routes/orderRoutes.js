import express from "express";
import Order from "../models/Order.js";
import { protect } from "../middleware/auth.js";
import { admin } from "../middleware/admin.js";

const router = express.Router();

// Place order
router.post("/", protect, async (req, res) => {
  const order = await Order.create({ ...req.body, user: req.user._id });
  res.status(201).json({ message: "Order placed", order });
});

// Get all orders (admin)
router.get("/", protect, admin, async (req, res) => {
  const orders = await Order.find().populate("user", "name email").populate("products.product");
  res.json(orders);
});

export default router;
