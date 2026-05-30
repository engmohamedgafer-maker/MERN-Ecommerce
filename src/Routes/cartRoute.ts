import express from "express";
import { addItemToCart, getActiveCartForUser, updateItemToCart } from "../Services/cartService";
import validateJWT, { extendreq } from "../middelwares/validateJWT";
import productModel from "../Model/productModel";

const router = express.Router();

router.get("/", validateJWT, async (req: extendreq, res) => {
  const userId = req.user._id;
  const cart = await getActiveCartForUser({ userId });
  res.send(cart);
});

router.post("/items", validateJWT, async (req: extendreq, res) => {
  const userId = req.user._id;
  const { productId, quantity } = req.body;
  const response = await addItemToCart({ userId, productId, quantity });
  res.send(response);
});
router.put("/items", validateJWT, async (req: extendreq, res) => {
  const userId = req.user._id;
  const { productId, quantity } = req.body;
  const response = await updateItemToCart({ userId, productId, quantity });
  res.send(response);
})

export default router;
