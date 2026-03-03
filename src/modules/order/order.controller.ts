import { Response } from "express";
import Order from "./order.model";
import Cart from "../cart/cart.model";
import { AuthRequest } from "../../middlewares/protect";

/**
 * @desc Create order from cart
 * @route POST /api/orders
 */
export const createOrder = async (req: AuthRequest, res: Response) => {
  if (req.user.role !== "buyer") return res.status(403).json({ message: "Only buyers can create orders" });

  const { payment_method, expected_delivery, shipping_address } = req.body;

  const cart = await Cart.findOne({ user: req.user._id }).populate("items.product");
  if (!cart || cart.items.length === 0) return res.status(400).json({ message: "Cart is empty" });

  const orderItems = cart.items.map(i => ({
    product: i.product._id,
    quantity: i.quantity,
    total_price: i.total_price
  }));

  const order = await Order.create({
    user: req.user._id,
    items: orderItems,
    payment_method,
    expected_delivery,
    shipping_address,
  });

  // Empty cart after order
  cart.items = [];
  await cart.save();

  res.status(201).json(order);
};

/**
 * @desc Get buyer's own orders
 * @route GET /api/orders
 */
export const getMyOrders = async (req: AuthRequest, res: Response) => {
  if (req.user.role !== "buyer") return res.status(403).json({ message: "Only buyers can access orders" });

  const orders = await Order.find({ user: req.user._id }).populate("items.product");
  res.status(200).json(orders);
};

/**
 * @desc Admin get all orders
 * @route GET /api/orders/all
 */
export const getAllOrders = async (_req: AuthRequest, res: Response) => {
  const orders = await Order.find().populate("items.product").populate("user", "name email");
  res.status(200).json(orders);
};