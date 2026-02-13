import Product from "../models/product.model.js";
import { AppError } from "../utils/appError.js";

export const getProducts = async (req, res, next) => {
  try {
    const { category } = req.query;

    const filter = { isActive: true };

    if (category) {
      filter.category = category;
    }

    const products = await Product.find(filter)
      .populate("category", "name slug")
      .sort({ createdAt: -1 });

    res.status(200).json(products);
  } catch (error) {
    next(error);
  }
};

export const getAllProductsForAdmin = async (_req, res, next) => {
  try {
    const products = await Product.find()
      .populate("category", "name slug")
      .sort({ createdAt: -1 });

    res.status(200).json(products);
  } catch (error) {
    next(error);
  }
};

export const createProduct = async (req, res, next) => {
  try {
    const { name, description, category, price, imageUrl, isActive } = req.body;

    if (!name || !category || price === undefined) {
      throw new AppError("name, category and price are required");
    }

    const product = await Product.create({
      name,
      description,
      category,
      price,
      imageUrl,
      isActive: isActive ?? true,
    });

    const populated = await product.populate("category", "name slug");
    res.status(201).json(populated);
  } catch (error) {
    next(error);
  }
};

export const updateProduct = async (req, res, next) => {
  try {
    const { id } = req.params;

    const product = await Product.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    }).populate("category", "name slug");

    if (!product) {
      throw new AppError("Product not found", 404);
    }

    res.status(200).json(product);
  } catch (error) {
    next(error);
  }
};

export const deleteProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    const product = await Product.findByIdAndDelete(id);

    if (!product) {
      throw new AppError("Product not found", 404);
    }

    res.status(200).json({ message: "Product deleted" });
  } catch (error) {
    next(error);
  }
};