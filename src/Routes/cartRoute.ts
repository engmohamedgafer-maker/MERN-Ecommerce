import express from "express";
import {
  addItemToCart,
  clearCart,
  deleteItemInCart,
  getActiveCartForUser,
  updateItemToCart,
} from "../Services/cartService";
import validateJWT, { extendreq } from "../middelwares/validateJWT";
import productModel from "../Model/productModel";

const router = express.Router();

router.get("/", validateJWT, async (req: extendreq, res) => {
  const userId = req.user._id;
  const cart = await getActiveCartForUser({ userId });
  res.send(cart);
});

router.delete("/", validateJWT, async (req: extendreq, res) => {
  const userId = req.user._id;
  const response = await clearCart({ userId });
  res.send(response);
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
});
router.delete("/items/:productId", validateJWT, async (req: extendreq, res) => {
  const userId = req?.user?._id;
  const { productId } = req.params;
  const response = await deleteItemInCart({ userId, productId });
});

export default router;
