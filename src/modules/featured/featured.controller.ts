import { Response } from "express";
import Featured from "./featured.model";
import Product from "../product/product.model";
import { AuthRequest } from "../../middlewares/protect";

/**
 * @desc Admin mark product as featured
 * @route POST /api/featured
 */
export const markFeatured = async (req: AuthRequest, res: Response) => {
  const { productId } = req.body;

  const product = await Product.findById(productId);
  if (!product) return res.status(404).json({ message: "Product not found" });

  const existing = await Featured.findOne({ product: productId });
  if (existing) return res.status(400).json({ message: "Product already featured" });

  const featured = await Featured.create({ product: productId });
  res.status(201).json(featured);
};

/**
 * @desc Get all featured products
 * @route GET /api/featured
 */
export const getFeatured = async (_req: any, res: Response) => {
  const featuredProducts = await Featured.find().populate("product");
  res.status(200).json(featuredProducts.map(f => f.product));
};