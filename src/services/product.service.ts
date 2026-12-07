import { Prisma } from "@prisma/client";
import AppError from "../errors/app.error.js";
import {
  CreateProductInput,
  ProductQueryInput,
  UpdateProductInput,
} from "../validation/product.validation.js";
import { ProductRepository } from "../repository/product.repository.js";
export class ProductService {
  constructor(private readonly productRepo: ProductRepository) {}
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

  async createProduct(data: CreateProductInput) {
    const product = await this.productRepo.create(data);
    return product;
  }
  async updateProduct(data: UpdateProductInput, productId: number) {
    await this.getByIdProduct(productId);
    const updateProduct = await this.productRepo.update(productId, data);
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
    return deleteProduct;
  }
}
