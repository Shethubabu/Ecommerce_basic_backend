import { Request, Response } from "express";
import User from "../user/user.model";
import { generateToken } from "./auth.utils";

/**
 * @desc Register new user
 * @route POST /api/auth/register
 */
export const register = async (req: Request, res: Response) => {
  const { name, email, password, role } = req.body;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return res.status(400).json({ message: "User already exists" });
  }

  const user = await User.create({
    name,
    email,
    password,
    role,
  });

  return res.status(201).json({
    message: "User registered successfully",
    token: generateToken(user._id.toString()),
  });
};

/**
 * @desc Login user
 * @route POST /api/auth/login
 */
export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  return res.status(200).json({
    message: "Login successful",
    token: generateToken(user._id.toString()),
  });
};