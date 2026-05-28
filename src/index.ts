import express from "express";
import mongoose from "mongoose";
import userRoutes from "./Routes/userRoutes";

const app = express();
const port = 3000;
app.use(express.json());
app.use('/user',userRoutes)
mongoose
  .connect("mongodb://localhost:27017/ecommerce")
  .then(()=>console.log("connected"));

app.listen(port, () => console.log("listening ..."));
