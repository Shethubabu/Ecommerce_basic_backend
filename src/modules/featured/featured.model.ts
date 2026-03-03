import mongoose, { Document, Schema } from "mongoose";

export interface IFeatured extends Document {
  product: mongoose.Types.ObjectId;
}

const featuredSchema = new Schema<IFeatured>(
  {
    product: { type: Schema.Types.ObjectId, ref: "Product", required: true, unique: true },
  },
  { timestamps: true }
);

export default mongoose.model<IFeatured>("Featured", featuredSchema);