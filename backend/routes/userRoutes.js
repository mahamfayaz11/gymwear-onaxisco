import express from "express";
import User from "../models/User.js";
import jwt from "jsonwebtoken";
import { protect } from "../middleware/auth.js";

const router = express.Router();

// Generate JWT
const generateToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });

// Register
router.post("/register", async (req, res) => {
  const { name, email, password } = req.body;
  const userExists = await User.findOne({ email });
  if (userExists) return res.status(400).json({ message: "User already exists" });

  const user = await User.create({ name, email, password });
  if (user) res.status(201).json({ token: generateToken(user._id), user });
  else res.status(400).json({ message: "Invalid data" });
});

// Login
router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (user && await user.matchPassword(password)) res.json({ token: generateToken(user._id), user });
  else res.status(401).json({ message: "Invalid credentials" });
});

// Get user profile
router.get("/profile", protect, async (req, res) => {
  res.json(req.user);
});

export default router;
