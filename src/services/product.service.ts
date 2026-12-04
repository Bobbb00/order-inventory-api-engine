import { Prisma } from "@prisma/client";
import { prisma } from "../config/prisma.js";
import AppError from "../errors/app.error.js";
import {
  CreateProductInput,
  ProductQueryInput,
  UpdateProductInput,
} from "../validation/product.validation.js";
export class ProductService {
  static async getByIdProduct(ProductId: number) {
    const getProduct = await prisma.product.findUnique({
      where: { id: ProductId },
    });
    if (!getProduct) {
      throw new AppError("Produk tidak ditemukan", 404);
    }
    return getProduct;
  }

  static async getAllProduct(query: ProductQueryInput) {
    const { page, limit, search } = query;
    const skip = (query.page - 1) * query.limit;

    const where: Prisma.ProductWhereInput = search
      ? {
          name: {
            contains: search,
            mode: "insensitive",
          },
        }
      : {};

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: "desc" },
      }),
      prisma.product.count({ where }),
    ]);
    return {
      products,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  static async createProduct(data: CreateProductInput) {
    const product = await prisma.product.create({ data });
    return product;
  }
  static async updateProduct(data: UpdateProductInput, productId: number) {
    await this.getByIdProduct(productId);
    const updateProduct = await prisma.product.update({
      where: { id: productId },
      data,
    });
    return updateProduct;
  }

  static async deleteProduct(productId: number) {
    await this.getByIdProduct(productId);
    const validated = await prisma.orderItem.findFirst({
      where: { productId },
    });
    if (validated) {
      throw new AppError(
        "Produk tidak dapat dihapus karena sudah memiliki riwayat pesanan",
        409,
      );
    }
    const deleteProduct = await prisma.product.delete({
      where: { id: productId },
    });
    return deleteProduct;
  }
}
