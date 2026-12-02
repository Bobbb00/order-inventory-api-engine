import { Router } from "express";
import { ProductController } from "../controllers/product.controller.js";
import { authMiddleware, roleGuard } from "../middlewares/auth.middleware.js";

const productRoutes = Router();

// public
productRoutes.get("/", ProductController.getAllProduct);
productRoutes.get("/:id", ProductController.getById);

// admin
productRoutes.post("/", authMiddleware, roleGuard("ADMIN"), ProductController.create);
productRoutes.put("/:id", authMiddleware, roleGuard("ADMIN"), ProductController.update);
productRoutes.delete("/:id", authMiddleware, roleGuard("ADMIN"), ProductController.delete);

export default productRoutes;