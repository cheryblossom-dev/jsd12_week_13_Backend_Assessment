import express from "express";
import productRoutes from "./routes/products.js";
import { connect } from "mongoose";
import { connectDB } from "./config/db.js";

const app = express();

app.use(express.json());

app.use("/products", productRoutes);

app.listen(5000, () => {
  console.log("Server running");
});
connectDB();
export default app;
