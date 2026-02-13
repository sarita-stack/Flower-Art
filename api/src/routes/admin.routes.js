import { Router } from "express";
import { adminAuth } from "../middleware/adminAuth.js";
import {
  createCategory,
  updateCategory,
  deleteCategory,
} from "../controllers/category.controller.js";
import {
  createProduct,
  updateProduct,
  deleteProduct,
  getAllProductsForAdmin,
} from "../controllers/product.controller.js";
import { getOrders, updateOrderStatus } from "../controllers/order.controller.js";

const router = Router();

router.use(adminAuth);

router.get("/products", getAllProductsForAdmin);
router.post("/products", createProduct);
router.put("/products/:id", updateProduct);
router.delete("/products/:id", deleteProduct);

router.post("/categories", createCategory);
router.put("/categories/:id", updateCategory);
router.delete("/categories/:id", deleteCategory);

router.get("/orders", getOrders);
router.patch("/orders/:id/status", updateOrderStatus);

export default router;