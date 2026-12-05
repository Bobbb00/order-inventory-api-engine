import { beforeEach, describe, expect, it, vi } from "vitest";
import { prisma } from "../src/config/prisma.js";
import { ProductService } from "../src/services/product.service.js";

vi.mock("../src/config/prisma.js", () => ({
  prisma: {
    product: {
      findUnique: vi.fn(),
      delete: vi.fn(),
    },
    orderItem: {
      findFirst: vi.fn(),
    },
  },
}));

describe("ProductService Unit Test (Mocked Prisma", () => {
  beforeEach(() => {
    vi.clearAllMocks(); // reset notes call mock before every test
  });

  it("Must be error if product not found getByIdProduct", async () => {
    vi.mocked(prisma.product.findUnique).mockResolvedValue(null);

    await expect(ProductService.getByIdProduct(999)).rejects.toThrow(
      "Produk tidak ditemukan",
    );
  });

  it("Must be rejected deleteProduct if product already ordered", async () => {
    vi.mocked(prisma.product.findUnique).mockResolvedValue({
      id: 1,
      name: "Keyboard",
    } as any);

    vi.mocked(prisma.orderItem.findFirst).mockResolvedValue({
      id: 10,
      productId: 1,
    } as any);

    await expect(ProductService.deleteProduct(1)).rejects.toThrow(
      "Produk tidak dapat dihapus karena sudah memiliki riwayat pesanan",
    );

    expect(prisma.product.delete).not.toHaveBeenCalled();
  });
});
