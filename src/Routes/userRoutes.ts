import express, { request } from "express";
import { login, register } from "../Services/services";

const router = express.Router();

router.post("/register", async (req, res) => {
  try {
    const data = req.body;
    const result = await register(data);
    res.send(result);
  } catch (error) {
    res.send("there is an error");
  }
});

router.post("/login", async (request, response) => {
  try {
    const { email, password } = request.body;
    const data = await login({ email, password });
    response.send(data);
  } catch (error) {
    response.send("there is an error");
  }
});

export default router;
