import { NextFunction, Request, Response } from "express";
import AppError from "../errors/app.error.js";
import {
  createOrderSchema,
  updateOrderStatusSchema,
} from "../validation/order.validation.js";
import { OrderService } from "../services/order.service.js";

export class OrderController {
  static async createOrder(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = req.user?.id;
      if (!userId) {
        throw new AppError("Unauthorized", 401);
      }
      const validated = createOrderSchema.parse(req.body);
      const creatOrder = await OrderService.createOrder(userId, validated);
      res.status(201).json({
        success: true,
        message: "Order berhasil dibuat",
        data: creatOrder,
      });
    } catch (error) {
      next(error);
    }
  }

  static async getMyOrders(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = req.user?.id;
      if (!userId) {
        throw new AppError("Unauthorized", 401);
      }
      const myOrders = await OrderService.getMyOrders(userId);
      res.status(200).json({
        success: true,
        message: "OK",
        data: myOrders,
      });
    } catch (error) {
      next(error);
    }
  }

  static async getAllOrders(req: Request, res: Response, next: NextFunction) {
    try {
      const allOrders = await OrderService.getAllOrders();
      res.status(200).json({
        success: true,
        message: "OK",
        data: allOrders,
      });
    } catch (error) {
      next(error);
    }
  }

  static async updateOrderStatus(
    req: Request,
    res: Response,
    next: NextFunction,
  ) {
    try {
      const id = Number(req.params.id);
      if (isNaN(id) || id <= 0) {
        throw new AppError("ID order tidak valid", 400);
      }
      const validated = updateOrderStatusSchema.parse(req.body);
      const status = await OrderService.updateOrderStatus(id, validated);
      res.status(200).json({
        success: true,
        message: "OK",
        data: status,
      });
    } catch (error) {
      next(error);
    }
  }
}
