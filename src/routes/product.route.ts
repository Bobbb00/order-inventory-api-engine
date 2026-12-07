import { Router } from "express";
import { ProductController } from "../controllers/product.controller.js";
import { authMiddleware, roleGuard } from "../middlewares/auth.middleware.js";
import { ProductRepository } from "../repository/product.repository.js";
import { ProductService } from "../services/product.service.js";

const productRoutes = Router();
const productRepo = new ProductRepository();
const productService = new ProductService(productRepo);
const productController = new ProductController(productService);

// public
productRoutes.get("/", productController.getAllProduct);
productRoutes.get("/:id", productController.getById);

// admin
productRoutes.post(
  "/",
  authMiddleware,
  roleGuard("ADMIN"),
  productController.create,
);
productRoutes.put(
  "/:id",
  authMiddleware,
  roleGuard("ADMIN"),
  productController.update,
);
productRoutes.delete(
  "/:id",
  authMiddleware,
  roleGuard("ADMIN"),
  productController.delete,
);

export default productRoutes;
