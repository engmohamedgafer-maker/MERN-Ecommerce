import { cartModel, ICart, ICartItem } from "../Model/cartModel";
import { IOrderItem, orderModel } from "../Model/orderModel";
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

interface ClearCart {
  userId: string;
}

export const clearCart = async ({ userId }: ClearCart) => {
  const cart = await getActiveCartForUser({ userId });
  cart.items = [];
  cart.totalAmount = 0;
  return await cart.save();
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
  let total = calculateCartTotalItems({ cartItems: otherCartItems });

  existsInCart.quantity = quantity;

  total += existsInCart.quantity * existsInCart.unitPrice;
  cart.totalAmount = total;
  const updatedCart = await cart.save();
  return updatedCart;
};

interface DeleteItemInCart {
  userId: string;
  productId: any;
}
export const deleteItemInCart = async ({
  userId,
  productId,
}: DeleteItemInCart) => {
  const cart = await getActiveCartForUser({ userId });
  const existsInCart = await cart.items.find(
    (p) => p.product.toString() === productId,
  );
  if (!existsInCart) {
    return " item doesnot exist";
  }
  const otherCartItems = cart.items.filter(
    (p) => p.product.toString() !== productId,
  );
  let total = calculateCartTotalItems({ cartItems: otherCartItems });
  cart.items = otherCartItems;
  cart.totalAmount = total;
  const deleteCart = await cart.save();
  return deleteCart;
};

const calculateCartTotalItems = ({ cartItems }: { cartItems: ICartItem[] }) => {
  const total = cartItems.reduce((sum, product) => {
    sum += product.quantity * product.unitPrice;
    return sum;
  }, 0);
  return total;
};

interface Checkout {
  userId: string;
  address: string;
}

export const checkout = async ({ userId, address }: Checkout) => {
  const cart = await getActiveCartForUser({ userId });
  const orderItems: IOrderItem[] = [];
  for (const item of cart.items) {
    const product = await productModel.findById(item.product);
    if (!product) {
      return "product not found";
    }

    const orderItem: IOrderItem = {
      productImage: product.image,
      productTitle: product.title,
      quantity: item.quantity,
      unitPrice: item.unitPrice,
    };
    orderItems.push(orderItem);
  }
  const order = await orderModel.create({
    orderItems,
    total: cart.totalAmount,
    address,
    userId,
  });
  await order.save();
  cart.status = "completed";
  await cart.save();
  return order;
};
