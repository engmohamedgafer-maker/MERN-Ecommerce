import express, { request } from "express";
import { login, register } from "../Services/services";

const router = express.Router();

router.post("/register", async (req, res) => {
  const data = req.body;
  const result = await register(data);
  res.send(result);
});

router.post("/login", async (request, response) => {
  const { email, password } = request.body;
  const data = await login({ email, password });
  response.send(data);
});

export default router;
