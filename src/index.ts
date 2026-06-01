import dotenv from "dotenv";
import express from "express";
import mongoose from "mongoose";
import userRoutes from "./Routes/userRoutes";
import { seedIntialProduct } from "./Services/productServices";
import productRoute from "./Routes/productRoute";
import cartRoute from "./Routes/cartRoute";

dotenv.config();

const app = express();
const port = 3000;
app.use(express.json());
console.log(process.env.DB_URL);
mongoose.connect(process.env.DB_URL || "").then(() => console.log("connected"));

seedIntialProduct();

app.use("/user", userRoutes);
app.use("/products", productRoute);
app.use("/cart", cartRoute);

app.listen(port, () => console.log("listening ..."));
