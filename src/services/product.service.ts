import { Prisma } from "@prisma/client";
import AppError from "../errors/app.error.js";
import {
  CreateProductInput,
  ProductQueryInput,
  UpdateProductInput,
} from "../validation/product.validation.js";
import { ProductRepository } from "../repository/product.repository.js";
import { redis } from "../config/redis.js";
export class ProductService {
  constructor(private readonly productRepo: ProductRepository) {}

  // redis
  private async clearProductCache() {
    try {
      const keys = await redis.keys("products:*");
      if (keys.length > 0) {
        await redis.del(...keys);
      }
    } catch {}
  }
  async getByIdProduct(ProductId: number) {
    const getProduct = await this.productRepo.findById(ProductId);
    if (!getProduct) {
      throw new AppError("Produk tidak ditemukan", 404);
    }
    return getProduct;
  }

  async getAllProduct(query: ProductQueryInput) {
    const { page, limit, search } = query;
    const skip = (query.page - 1) * query.limit;

    // redis
    const cachedKey = `products:${page}:${limit}:${search || "all"}`;

    try {
      const cached = await redis.get(cachedKey);
      if (cached) {
        return JSON.parse(cached);
      }
    } catch {}
    const where: Prisma.ProductWhereInput = search
      ? {
          name: {
            contains: search,
            mode: "insensitive",
          },
        }
      : {};

    const [products, total] = await this.productRepo.findManyAndCount(
      where,
      skip,
      limit,
    );

    const result = {
      products,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
    try {
      await redis.set(cachedKey, JSON.stringify(result), "EX", 60);
    } catch {}

    return result;
  }

  async createProduct(data: CreateProductInput) {
    const product = await this.productRepo.create(data);
    await this.clearProductCache();
    return product;
  }
  async updateProduct(data: UpdateProductInput, productId: number) {
    await this.getByIdProduct(productId);
    const updateProduct = await this.productRepo.update(productId, data);
    await this.clearProductCache();
    return updateProduct;
  }

  async deleteProduct(productId: number) {
    await this.getByIdProduct(productId);
    const validated =
      await this.productRepo.findOrderItemByProductId(productId);
    if (validated) {
      throw new AppError(
        "Produk tidak dapat dihapus karena sudah memiliki riwayat pesanan",
        409,
      );
    }
    const deleteProduct = await this.productRepo.delete(productId);
    await this.clearProductCache();
    return deleteProduct;
  }
}
