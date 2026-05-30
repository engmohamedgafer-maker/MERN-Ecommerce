import { cartModel } from "../Model/cartModel";
import productModel from "../Model/productModel";

interface CreateCartForUser {
  userId: string;
}

const createCartForUser = async ({ userId }: CreateCartForUser) => {
  const cart = await cartModel.create({ userId });
  await cart.save();
  return cart;
};
interface GetActiveCartForUser {
  userId: string;
}

export const getActiveCartForUser = async ({
  userId,
}: GetActiveCartForUser) => {
  let cart = await cartModel.findOne({ userId, status: "active" });
  if (!cart) {
    cart = await createCartForUser({ userId });
  }
  return cart;
};

interface AddItemToCart {
  productId: any;
  quantity: number;
  userId: string;
}

export const addItemToCart = async ({
  productId,
  quantity,
  userId,
}: AddItemToCart) => {
  const cart = await getActiveCartForUser({ userId });
  const existsInCart = await cart.items.find((p) => p.product === productId);
  if (existsInCart) {
    return "item already exists";
  }
  const product = await productModel.findById(productId);
  if (!product) {
    return "product not found";
  }
  if (product.stock < quantity) {
    return "low stock for item";
  }

  cart.items.push({
    product: productId,
    unitPrice: product.price,
    quantity: quantity,
  });
  cart.totalAmount += product.price * quantity;
  const updateCart = await cart.save();
  return updateCart;
};

interface UpdateItemToCart {
  productId: any;
  quantity: number;
  userId: string;
}

export const updateItemToCart = async ({
  productId,
  quantity,
  userId,
}: UpdateItemToCart) => {
  const cart = await getActiveCartForUser({ userId });
  const existsInCart = await cart.items.find(
    (p) => p.product.toString() === productId,
  );
  if (!existsInCart) {
    return " item doesnot exist";
  }
  const product = await productModel.findById(productId);
  if (!product) {
    return "product not found";
  }
  if (product.stock < quantity) {
    return "low stock for item";
  }
  const otherCartItems = cart.items.filter(
    (p) => p.product.toString() !== productId,
  );
  let total = otherCartItems.reduce((sum, product) => {
    sum += product.quantity * product.unitPrice;
    return sum;
  }, 0);
  existsInCart.quantity = quantity;

  total += existsInCart.quantity * existsInCart.unitPrice;
  cart.totalAmount = total;
  const updatedCart = await cart.save();
  return updatedCart;
};
