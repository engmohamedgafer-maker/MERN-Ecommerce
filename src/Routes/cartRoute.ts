import express from "express";
import { getActiveCartForUser } from "../Services/cartService";
import validateJWT, { extendreq } from "../middelwares/validateJWT";

const router = express.Router();

router.get("/", validateJWT ,async (req:extendreq , res) => {
  const userId = req.user._id ;
  const cart = await getActiveCartForUser({ userId });
  res.send(cart);
});

export default router;
