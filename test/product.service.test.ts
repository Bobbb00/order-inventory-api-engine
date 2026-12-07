import { beforeEach, describe, expect, it, vi } from "vitest";
import { ProductService } from "../src/services/product.service.js";

const mockRepo = {
  findById: vi.fn(),
  findOrderItemByProductId: vi.fn(),
  delete: vi.fn(),
};
const productService = new ProductService(mockRepo as any);

describe("ProductService Unit Test (Mocked Prisma", () => {
  beforeEach(() => {
    vi.clearAllMocks(); // reset notes call mock before every test
  });

  it("Must be error if product not found getByIdProduct", async () => {
    vi.mocked(mockRepo.findById).mockResolvedValue(null);

    await expect(productService.getByIdProduct(999)).rejects.toThrow(
      "Produk tidak ditemukan",
    );
  });

  it("Must be rejected deleteProduct if product already ordered", async () => {
    vi.mocked(mockRepo.findById).mockResolvedValue({
      id: 1,
      name: "Keyboard",
    } as any);

    vi.mocked(mockRepo.findOrderItemByProductId).mockResolvedValue({
      id: 10,
      productId: 1,
    } as any);

    await expect(productService.deleteProduct(1)).rejects.toThrow(
      "Produk tidak dapat dihapus karena sudah memiliki riwayat pesanan",
    );

    expect(mockRepo.delete).not.toHaveBeenCalled();
  });
});
