import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    customerName: {
      type: String,
      required: true,
      trim: true,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
    },
    eventDate: {
      type: Date,
      required: true,
    },
    category: {
      type: String,
      required: true,
      trim: true,
    },
    product: {
      type: String,
      default: "Custom",
      trim: true,
    },
    message: {
      type: String,
      default: "",
      trim: true,
    },
    budget: {
      type: Number,
      min: 0,
      default: null,
    },
    status: {
      type: String,
      enum: ["new", "in-progress", "completed", "cancelled"],
      default: "new",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Order", orderSchema);