// findbyid
// update
// create
// findMany
// transaction

import { OrderStatus, Prisma } from "@prisma/client";
import { prisma } from "../config/prisma.js";

export class OrderRepository {
  async withTransaction<T>(
    callback: (tx: Prisma.TransactionClient) => Promise<T>,
  ): Promise<T> {
    return prisma.$transaction(callback);
  }

  async findById(productId: number, tx: Prisma.TransactionClient = prisma) {
    return tx.order.findUnique({ where: { id: productId } });
  }

  async findByUserId(userId: number) {
    return prisma.order.findMany({
      where: { userId },
      include: {
        orderItems: { include: { product: true } },
      },
      orderBy: { createdAt: "desc" },
    });
  }

  async findAll() {
    return prisma.order.findMany({
      include: {
        user: { select: { id: true, name: true, email: true } },
        orderItems: { include: { product: true } },
      },
      orderBy: { createdAt: "desc" },
    });
  }

  async create(
    userId: number,
    totalAmount: number,
    items: {
      productId: number;
      quantity: number;
      unitPrice: number;
    }[],
    tx: Prisma.TransactionClient = prisma,
  ) {
    return tx.order.create({
      data: {
        userId,
        totalAmount,
        orderItems: {
          create: items.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
          })),
        },
      },
      include: { orderItems: true },
    });
  }

  async updateStatus(id: number, status: OrderStatus) {
    return prisma.order.update({
      where: { id },
      data: { status },
    });
  }
}
