import { Response } from "express";
import User from "./user.model";
import { AuthRequest } from "../../middlewares/protect";

/**
 * @desc Get current user profile
 * @route GET /api/users/me
 */
export const getProfile = async (req: AuthRequest, res: Response) => {
  res.status(200).json(req.user);
};

/**
 * @desc Add address to user
 * @route POST /api/users/address
 */
export const addAddress = async (req: AuthRequest, res: Response) => {
  const { street, city, state, country, pincode } = req.body;

  const user = await User.findById(req.user._id);
  if (!user) return res.status(404).json({ message: "User not found" });

  user.addresses.push({ street, city, state, country, pincode });
  await user.save();

  res.status(200).json(user.addresses);
};

/**
 * @desc Admin get all users
 * @route GET /api/users
 */
export const getAllUsers = async (_req: AuthRequest, res: Response) => {
  const users = await User.find().select("-password");
  res.status(200).json(users);
};