import { Prisma } from "@prisma/client";
import { prisma } from "../config/prisma.js";
import {
  CreateOrderInput,
  UpdateOrderStatusInput,
} from "../validation/order.validation.js";
import AppError from "../errors/app.error.js";
import { id } from "zod/locales";

export class OrderService {
  static async createOrder(userId: number, data: CreateOrderInput) {
    return await prisma.$transaction(async (tx) => {
      let totalAmount = 0;
      const orderItemsData: {
        productId: number;
        quantity: number;
        unitPrice: Prisma.Decimal;
      }[] = [];

      for (const item of data.items) {
        const product = await tx.product.findUnique({
          where: { id: item.productId },
        });

        if (!product) {
          throw new AppError(
            `Produk dengan ID ${item.productId} tidak ditemukan`,
            404,
          );
        }
        if (product.stock < item.quantity) {
          throw new AppError(
            `Stok produk ${product.name} tidak mencukupi`,
            400,
          );
        }

        await tx.product.update({
          where: { id: product.id },
          data: { stock: { decrement: item.quantity } },
        });

        totalAmount += Number(product.price) * item.quantity;
        orderItemsData.push({
          productId: product.id,
          quantity: item.quantity,
          unitPrice: product.price,
        });
      }

      const newOrder = await tx.order.create({
        data: {
          userId,
          totalAmount,
          orderItems: {
            create: orderItemsData,
          },
        },
        include: {
          orderItems: true,
        },
      });
      return newOrder;
    });
  }

  static async getMyOrders(usersId: number) {
    const order = await prisma.order.findMany({
      where: { userId: usersId },
      include: { orderItems: { include: { product: true } } },
      orderBy: { createdAt: "desc" },
    });
    return order;
  }

  static async getAllOrders() {
    const orders = await prisma.order.findMany({
      include: {
        user: { select: { id: true, name: true, email: true } },
        orderItems: { include: { product: true } },
      },
      orderBy: { createdAt: "desc" },
    });
    return orders;
  }

  static async updateOrderStatus(
    orderId: number,
    data: UpdateOrderStatusInput,
  ) {
    const order = await prisma.order.findUnique({
      where: { id: orderId },
    });
    if (!order) {
      throw new AppError("Order tidak ditemukan", 404);
    }
    const newOrder = await prisma.order.update({
      where: { id: orderId },
      data: { status: data.status },
    });

    return newOrder;
  }
}
