import express from "express";
import mongoose from "mongoose";
import userRoutes from "./Routes/userRoutes";
import { seedIntialProduct } from "./Services/productServices";
import productRoute from "./Routes/productRoute";
import cartRoute from "./Routes/cartRoute";

const app = express();
const port = 3000;
app.use(express.json());

mongoose
  .connect("mongodb://localhost:27017/ecommerce")
  .then(() => console.log("connected"));


seedIntialProduct();


app.use("/user", userRoutes);
app.use("/products", productRoute);
app.use("/cart", cartRoute);


app.listen(port, () => console.log("listening ..."));
