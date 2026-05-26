import express from "express";
import Product from "../models/Products.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});
router.post("/", async (req, res) => {
  try {
    const { id, name, price, quantity } = req.body;

    const newProduct = await Product.create({
      id: String(Date.now()),
      name,
      price,
      quantity,
    });

    res.status(201).json(newProduct);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});
router.get("/:id", async (req, res) => {
  const product = await Product.findOne({ id: req.params.id });

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.json(product);
});
router.put("/:id", async (req, res) => {
  const updated = await Product.findOneAndUpdate(
    { id: req.params.id },
    req.body,
    { new: true },
  );

  if (!updated) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.json(updated);
});
router.delete("/:id", async (req, res) => {
  const deleted = await Product.findOneAndDelete({ id: req.params.id });

  if (!deleted) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.json({ message: "Deleted successfully" });
});

export default router;
