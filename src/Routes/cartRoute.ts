import express from "express";
import {
  addItemToCart,
  checkout,
  clearCart,
  deleteItemInCart,
  getActiveCartForUser,
  updateItemToCart,
} from "../Services/cartService";
import validateJWT, { extendreq } from "../middelwares/validateJWT";
import productModel from "../Model/productModel";

const router = express.Router();

router.get("/", validateJWT, async (req: extendreq, res) => {
  try {
      const userId = req.user._id;
  const cart = await getActiveCartForUser({ userId });
  res.send(cart);
  } catch (error) {
    res.send("there is an error")
  }


});

router.delete("/", validateJWT, async (req: extendreq, res) => {
  try {
      const userId = req.user._id;
  const response = await clearCart({ userId });
  res.send(response);
  } catch (error) {
    res.send("there is an error")
  }

  

});

router.post("/items", validateJWT, async (req: extendreq, res) => {
  try {
    
  const userId = req.user._id;
  const { productId, quantity } = req.body;
  const response = await addItemToCart({ userId, productId, quantity });
  res.send(response);
  } catch (error) {
    res.send("there is an error")
  }

});
router.put("/items", validateJWT, async (req: extendreq, res) => {

try {
    
  const userId = req.user._id;
  const { productId, quantity } = req.body;
  const response = await updateItemToCart({ userId, productId, quantity });
  res.send(response);
  } catch (error) {
    res.send("there is an error")
  }

});
router.delete("/items/:productId", validateJWT, async (req: extendreq, res) => {

try {
    
  const userId = req?.user?._id;
  const { productId } = req.params;
  const response = await deleteItemInCart({ userId, productId });
  res.send(response);
  } catch (error) {
    res.send("there is an error")
  }

});

router.post("/checkout", validateJWT, async (req: extendreq, res) => {

try {
      const userId = req?.user?._id;
  const {address} = req.body
  const response = await checkout({ userId,address });
  res.send(response);
  } catch (error) {
    res.send("there is an error")
  }


});

export default router;
