import { NextFunction, Request, Response } from "express";
import AppError from "../errors/app.error.js";
import {
  createOrderSchema,
  updateOrderStatusSchema,
} from "../validation/order.validation.js";
import { OrderService } from "../services/order.service.js";

export class OrderController {
  constructor(private readonly orderService: OrderService) {}
  createOrder = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.user?.id;
      if (!userId) {
        throw new AppError("Unauthorized", 401);
      }
      const validated = createOrderSchema.parse(req.body);
      const creatOrder = await this.orderService.createOrder(userId, validated);
      res.status(201).json({
        success: true,
        message: "Order berhasil dibuat",
        data: creatOrder,
      });
    } catch (error) {
      next(error);
    }
  };

  getMyOrders = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.user?.id;
      if (!userId) {
        throw new AppError("Unauthorized", 401);
      }
      const myOrders = await this.orderService.getMyOrders(userId);
      res.status(200).json({
        success: true,
        message: "OK",
        data: myOrders,
      });
    } catch (error) {
      next(error);
    }
  };

  getAllOrders = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const allOrders = await this.orderService.getAllOrders();
      res.status(200).json({
        success: true,
        message: "OK",
        data: allOrders,
      });
    } catch (error) {
      next(error);
    }
  };

  updateOrderStatus = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const id = Number(req.params.id);
      if (isNaN(id) || id <= 0) {
        throw new AppError("ID order tidak valid", 400);
      }
      const validated = updateOrderStatusSchema.parse(req.body);
      const status = await this.orderService.updateOrderStatus(id, validated);
      res.status(200).json({
        success: true,
        message: "OK",
        data: status,
      });
    } catch (error) {
      next(error);
    }
  };
}
