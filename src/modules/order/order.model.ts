import mongoose, { Document, Schema } from "mongoose";

export interface IOrderItem {
  product: mongoose.Types.ObjectId;
  quantity: number;
  total_price: number;
}

export interface IOrder extends Document {
  user: mongoose.Types.ObjectId;
  items: IOrderItem[];
  payment_method: string;
  expected_delivery: Date;
  shipping_address: {
    street: string;
    city: string;
    state: string;
    country: string;
    pincode: string;
  };
}

const orderItemSchema = new Schema<IOrderItem>(
  {
    product: { type: Schema.Types.ObjectId, ref: "Product", required: true },
    quantity: { type: Number, required: true },
    total_price: { type: Number, required: true },
  },
  { _id: false }
);

const shippingSchema = new Schema<IOrder["shipping_address"]>({
  street: { type: String, required: true },
  city: { type: String, required: true },
  state: { type: String, required: true },
  country: { type: String, required: true },
  pincode: { type: String, required: true },
});

const orderSchema = new Schema<IOrder>(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    items: [orderItemSchema],
    payment_method: { type: String, required: true },
    expected_delivery: { type: Date, required: true },
    shipping_address: shippingSchema,
  },
  { timestamps: true }
);

export default mongoose.model<IOrder>("Order", orderSchema);