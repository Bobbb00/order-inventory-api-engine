import { Router } from "express";
import { OrderController } from "../controllers/order.controller.js";
import { authMiddleware, roleGuard } from "../middlewares/auth.middleware.js";

const orderRoutes = Router();
// customer
orderRoutes.post(
  "/",
  authMiddleware,
  roleGuard("CUSTOMER"),
  OrderController.createOrder,
);
orderRoutes.get(
  "/my-orders",
  authMiddleware,
  roleGuard("CUSTOMER"),
  OrderController.getMyOrders,
);

// admin
orderRoutes.get(
  "/",
  authMiddleware,
  roleGuard("ADMIN"),
  OrderController.getAllOrders,
);
orderRoutes.patch(
  "/:id/status",
  authMiddleware,
  roleGuard("ADMIN"),
  OrderController.updateOrderStatus,
);

export default orderRoutes;
