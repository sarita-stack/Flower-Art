import Category from "../models/category.model.js";
import { AppError } from "../utils/appError.js";

const toSlug = (value) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

export const getCategories = async (_req, res) => {
  const categories = await Category.find().sort({ createdAt: -1 });
  res.status(200).json(categories);
};

export const createCategory = async (req, res, next) => {
  try {
    const { name, imageUrl } = req.body;

    if (!name) {
      throw new AppError("Category name is required");
    }

    const category = await Category.create({
      name,
      slug: toSlug(name),
      imageUrl: imageUrl || "",
    });

    res.status(201).json(category);
  } catch (error) {
    next(error);
  }
};

export const updateCategory = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, imageUrl } = req.body;

    const payload = {};

    if (name) {
      payload.name = name;
      payload.slug = toSlug(name);
    }

    if (typeof imageUrl === "string") {
      payload.imageUrl = imageUrl;
    }

    const category = await Category.findByIdAndUpdate(id, payload, {
      new: true,
      runValidators: true,
    });

    if (!category) {
      throw new AppError("Category not found", 404);
    }

    res.status(200).json(category);
  } catch (error) {
    next(error);
  }
};

export const deleteCategory = async (req, res, next) => {
  try {
    const { id } = req.params;
    const category = await Category.findByIdAndDelete(id);

    if (!category) {
      throw new AppError("Category not found", 404);
    }

    res.status(200).json({ message: "Category deleted" });
  } catch (error) {
    next(error);
  }
};