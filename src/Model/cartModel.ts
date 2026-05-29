import mongoose, { Schema, Document, ObjectId } from "mongoose";
import { Iproduct } from "./productModel";

const cartStatus = ["active", "completed"];

export interface ICartItem extends Document {
  product: Iproduct;
  unitPrice: number;
  quantity: number;
}

export interface ICart extends Document {
  userId: ObjectId | string;
  items: ICartItem[];
  totalAmount: number;
  status: "active" | "completed";
}

const cartItemSchema = new Schema<ICartItem>({
  product: { type: Schema.Types.ObjectId, ref: "product", required: true },
  quantity: { type: Number, required: true, default: 1 },
  unitPrice: { type: Number, required: true },
});

const cartSchema = new Schema<ICart>({
  userId: { type: Schema.Types.ObjectId, ref: "users", required: true },
  items: [cartItemSchema],
  totalAmount: { type: Number },
  status: { type: String, enum: cartStatus, default: "active" },
});

export const cartModel = mongoose.model<ICart>("cart", cartSchema);
