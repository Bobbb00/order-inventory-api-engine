import { Router } from "express";
import { OrderController } from "../controllers/order.controller.js";
import { authMiddleware, roleGuard } from "../middlewares/auth.middleware.js";
import { OrderRepository } from "../repository/order.repository.js";
import { ProductRepository } from "../repository/product.repository.js";
import { OrderService } from "../services/order.service.js";

const orderRoutes = Router();
const orderRepo = new OrderRepository();
const productRepo = new ProductRepository();
const orderService = new OrderService(orderRepo, productRepo);
const orderController = new OrderController(orderService);

// customer
orderRoutes.post(
  "/",
  authMiddleware,
  roleGuard("CUSTOMER"),
  orderController.createOrder,
);
orderRoutes.get(
  "/my-orders",
  authMiddleware,
  roleGuard("CUSTOMER"),
  orderController.getMyOrders,
);

// admin
orderRoutes.get(
  "/",
  authMiddleware,
  roleGuard("ADMIN"),
  orderController.getAllOrders,
);
orderRoutes.patch(
  "/:id/status",
  authMiddleware,
  roleGuard("ADMIN"),
  orderController.updateOrderStatus,
);

export default orderRoutes;
