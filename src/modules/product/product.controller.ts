import { Request, Response } from "express";
import Product, { IProduct } from "./product.model";
import { AuthRequest } from "../../middlewares/protect";

/**
 * @desc Create a new product (Seller only)
 * @route POST /api/products
 */
export const createProduct = async (req: AuthRequest, res: Response) => {
  try {
    if (req.user.role !== "seller") {
      return res.status(403).json({ message: "Only sellers can create products" });
    }

    const { title, description, product_img, price } = req.body;

    const product: IProduct = await Product.create({
      title,
      description,
      product_img,
      price,
      seller: req.user._id,
    });

    res.status(201).json(product);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * @desc Update a product (Seller only, own product)
 * @route PUT /api/products/:id
 */
export const updateProduct = async (req: AuthRequest, res: Response) => {
  try {
    const product: IProduct | null = await Product.findById(req.params.id);

    if (!product) return res.status(404).json({ message: "Product not found" });

    if (product.seller.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized to update this product" });
    }

    const updatedProduct: IProduct | null = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.status(200).json(updatedProduct);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * @desc Delete a product (Seller only, own product)
 * @route DELETE /api/products/:id
 */
export const deleteProduct = async (req: AuthRequest, res: Response) => {
  try {
    const product: IProduct | null = await Product.findById(req.params.id);

    if (!product) return res.status(404).json({ message: "Product not found" });

    if (product.seller.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized to delete this product" });
    }

    await product.deleteOne();

    res.status(200).json({ message: "Product deleted successfully" });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * @desc Get all products (Public)
 * @route GET /api/products
 */
export const getAllProducts = async (_req: Request, res: Response) => {
  try {
    const products = await Product.find().populate("seller", "name email");
    res.status(200).json(products);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * @desc Get single product by ID (Public)
 * @route GET /api/products/:id
 */
export const getSingleProduct = async (req: Request, res: Response) => {
  try {
    const product: IProduct | null = await Product.findById(req.params.id).populate(
      "seller",
      "name email"
    );

    if (!product) return res.status(404).json({ message: "Product not found" });

    res.status(200).json(product);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};