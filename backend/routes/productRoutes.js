import express from "express";
import Product from "../models/Product.js";
import fs from "fs";
import path from "path";

const router = express.Router();

// DELETE PRODUCT + IMAGES
router.delete("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    // Delete images from uploads folder
    if (product.images && product.images.length > 0) {
      product.images.forEach((image) => {
        const filePath = path.join("uploads", image);
        fs.unlink(filePath, (err) => {
          if (err) console.log("Error deleting image:", err);
        });
      });
    }

    // Delete product from DB
    await Product.findByIdAndDelete(req.params.id);

    res.json({ message: "Product and images deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
