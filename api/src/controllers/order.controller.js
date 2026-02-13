import Order from "../models/order.model.js";
import { AppError } from "../utils/appError.js";

export const createOrder = async (req, res, next) => {
  try {
    const { customerName, phone, eventDate, category, product, message, budget } = req.body;

    if (!customerName || !phone || !eventDate || !category) {
      throw new AppError("customerName, phone, eventDate and category are required");
    }

    const order = await Order.create({
      customerName,
      phone,
      eventDate,
      category,
      product,
      message,
      budget,
    });

    res.status(201).json(order);
  } catch (error) {
    next(error);
  }
};

export const getOrders = async (_req, res, next) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.status(200).json(orders);
  } catch (error) {
    next(error);
  }
};

export const updateOrderStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const order = await Order.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true }
    );

    if (!order) {
      throw new AppError("Order not found", 404);
    }

    res.status(200).json(order);
  } catch (error) {
    next(error);
  }
};