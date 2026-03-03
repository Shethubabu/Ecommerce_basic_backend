import { Response } from "express";
import Cart from "./cart.model";
import Product from "../product/product.model";
import { AuthRequest } from "../../middlewares/protect";

/**
 * @desc Get current user's cart
 * @route GET /api/cart
 */
export const getCart = async (req: AuthRequest, res: Response) => {
  if (req.user.role !== "buyer") return res.status(403).json({ message: "Only buyers can access cart" });

  let cart = await Cart.findOne({ user: req.user._id }).populate("items.product");
  if (!cart) {
    cart = await Cart.create({ user: req.user._id, items: [] });
  }
  res.status(200).json(cart);
};

/**
 * @desc Add product to cart
 * @route POST /api/cart
 */
export const addToCart = async (req: AuthRequest, res: Response) => {
  if (req.user.role !== "buyer") return res.status(403).json({ message: "Only buyers can add to cart" });

  const { productId, quantity } = req.body;

  const product = await Product.findById(productId);
  if (!product) return res.status(404).json({ message: "Product not found" });

  let cart = await Cart.findOne({ user: req.user._id });
  if (!cart) cart = await Cart.create({ user: req.user._id, items: [] });

  const itemIndex = cart.items.findIndex(i => i.product.toString() === productId);
  if (itemIndex > -1) {
    cart.items[itemIndex].quantity += quantity;
    cart.items[itemIndex].total_price = cart.items[itemIndex].quantity * product.price;
  } else {
    cart.items.push({
      product: product._id,
      quantity,
      total_price: quantity * product.price
    });
  }

  await cart.save();
  res.status(200).json(cart);
};

/**
 * @desc Update quantity in cart
 * @route PUT /api/cart
 */
export const updateCartItem = async (req: AuthRequest, res: Response) => {
  if (req.user.role !== "buyer") return res.status(403).json({ message: "Only buyers can update cart" });

  const { productId, quantity } = req.body;
  const cart = await Cart.findOne({ user: req.user._id }).populate("items.product");

  if (!cart) return res.status(404).json({ message: "Cart not found" });

  const item = cart.items.find(i => i.product._id.toString() === productId);
  if (!item) return res.status(404).json({ message: "Product not in cart" });

  item.quantity = quantity;
  item.total_price = quantity * (item.product as any).price;

  await cart.save();
  res.status(200).json(cart);
};

/**
 * @desc Remove item from cart
 * @route DELETE /api/cart/:productId
 */
export const removeCartItem = async (req: AuthRequest, res: Response) => {
  if (req.user.role !== "buyer") return res.status(403).json({ message: "Only buyers can remove from cart" });

  const { productId } = req.params;
  const cart = await Cart.findOne({ user: req.user._id });

  if (!cart) return res.status(404).json({ message: "Cart not found" });

  cart.items = cart.items.filter(i => i.product.toString() !== productId);

  await cart.save();
  res.status(200).json(cart);
};