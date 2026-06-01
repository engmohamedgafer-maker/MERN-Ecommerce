import mongoose, { Schema, Document, ObjectId } from "mongoose";


export interface IOrderItem {
  productTitle: string;
  unitPrice: number;
  quantity: number;
  productImage: string;
}

export interface IOrder extends Document {
  userId: ObjectId | string;
  orderItems: IOrderItem[];
  total: number;
  address: string;
}

const orderItemSchema = new Schema<IOrderItem>({
  productTitle: { type: String, required: true },
  quantity: { type: Number, required: true, default: 1 },
  unitPrice: { type: Number, required: true },
  productImage: { type: String, required: true },
});

const orderSchema = new Schema<IOrder>({
  userId: { type: Schema.Types.ObjectId, ref: "users", required: true },
  orderItems: [orderItemSchema],
  total: { type: Number, default: 0 },
  address: {type: String,required:true}
});

export const orderModel = mongoose.model<IOrder>("order", orderSchema);
