import mongoose, { Document, Schema, Model } from "mongoose";
import bcrypt from "bcryptjs";

// ----------------- Types -----------------
export type UserRole = "buyer" | "seller" | "admin";

export interface IAddress {
  street: string;
  city: string;
  state: string;
  country: string;
  pincode: string;
}

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  role: UserRole;
  addresses: IAddress[];
  comparePassword(password: string): Promise<boolean>;
}

// ----------------- Address Schema -----------------
const addressSchema = new Schema<IAddress>(
  {
    street: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    country: { type: String, required: true },
    pincode: { type: String, required: true },
  },
  { _id: false }
);

// ----------------- User Schema -----------------
const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true, minlength: 6 },
    role: { type: String, enum: ["buyer", "seller", "admin"], default: "buyer" },
    addresses: [addressSchema],
  },
  { timestamps: true }
);

// ----------------- Pre-save Hook: Hash Password -----------------
// Modern async/await approach, no next() needed
userSchema.pre<IUser>("save", async function () {
  if (!this.isModified("password")) return;

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// ----------------- Instance Method: Compare Password -----------------
userSchema.methods.comparePassword = async function (enteredPassword: string): Promise<boolean> {
  return await bcrypt.compare(enteredPassword, this.password);
};

// ----------------- Export Model -----------------
const User: Model<IUser> = mongoose.model<IUser>("User", userSchema);
export default User;