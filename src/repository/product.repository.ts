import { Prisma } from "@prisma/client";
import { prisma } from "../config/prisma.js";
import {
  CreateProductInput,
  UpdateProductInput,
} from "../validation/product.validation.js";

export class ProductRepository {
  async findById(id: number, tx: Prisma.TransactionClient = prisma) {
    return tx.product.findUnique({ where: { id } });
  }

  async decrementStock(
    id: number,
    quantity: number,
    tx: Prisma.TransactionClient = prisma,
  ) {
    return tx.product.update({
      where: { id },
      data: { stock: { decrement: quantity } },
    });
  }

  async findManyAndCount(
    where: Prisma.ProductWhereInput,
    skip: number,
    take: number,
  ) {
    return Promise.all([
      prisma.product.findMany({
        where,
        skip,
        take,
        orderBy: { createdAt: "desc" },
      }),
      prisma.product.count({ where }),
    ]);
  }

  async create(data: CreateProductInput) {
    return await prisma.product.create({ data });
  }
  async update(id: number, data: UpdateProductInput) {
    return await prisma.product.update({ where: { id }, data });
  }
  async delete(id: number) {
    return await prisma.product.delete({ where: { id } });
  }
  async findOrderItemByProductId(productId: number) {
    return await prisma.orderItem.findFirst({ where: { productId } });
  }
}
