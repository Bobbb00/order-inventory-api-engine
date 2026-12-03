import { Prisma } from "@prisma/client";
import { prisma } from "../config/prisma.js";
import { CreateOrderInput } from "../validation/order.validation.js";
import AppError from "../errors/app.error.js";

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
}
