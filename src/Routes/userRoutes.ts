import express from "express";
import { register } from "../Services/services";

const router = express.Router();

router.post("/register", async (req, res) => {
  const data = req.body;
  const result = await register(data);
  res.send(result);
}); 



export default router;
