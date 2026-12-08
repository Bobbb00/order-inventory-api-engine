import {
  CreateOrderInput,
  UpdateOrderStatusInput,
} from "../validation/order.validation.js";
import AppError from "../errors/app.error.js";
import { OrderRepository } from "../repository/order.repository.js";
import { ProductRepository } from "../repository/product.repository.js";

export class OrderService {
  constructor(
    private readonly orderRepo: OrderRepository,
    private readonly productRepo: ProductRepository,
  ) {}
  async createOrder(userId: number, data: CreateOrderInput) {
    return await this.orderRepo.withTransaction(async (tx) => {
      let totalAmount = 0;
      const orderItemsData: {
        productId: number;
        quantity: number;
        unitPrice: number;
      }[] = [];

      for (const item of data.items) {
        const product = await this.productRepo.findById(item.productId, tx);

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

        await this.productRepo.decrementStock(product.id, item.quantity, tx);

        totalAmount += Number(product.price) * item.quantity;
        orderItemsData.push({
          productId: product.id,
          quantity: item.quantity,
          unitPrice: Number(product.price),
        });
      }

      const newOrder = await this.orderRepo.create(
        userId,
        totalAmount,
        orderItemsData,
        tx,
      );
      return newOrder;
    });
  }

  async getMyOrders(usersId: number) {
    const order = await this.orderRepo.findByUserId(usersId);
    return order;
  }

  async getAllOrders() {
    const orders = await this.orderRepo.findAll();
    return orders;
  }

  async updateOrderStatus(orderId: number, data: UpdateOrderStatusInput) {
    const order = await this.orderRepo.findById(orderId);
    if (!order) {
      throw new AppError("Order tidak ditemukan", 404);
    }
    const newOrder = await this.orderRepo.updateStatus(orderId, data.status);

    return newOrder;
  }
}
