import { describe, it, expect } from "vitest";
import { registerSchema } from "../src/validation/auth.validation.js";
import { createOrderSchema } from "../src/validation/order.validation.js";

describe("Validation Schemas Unit Test", () => {
  describe("registerSchema", () => {
    it("Must success if data valid", () => {
      const validInput = {
        name: "Azmi",
        email: "azmi@example.com",
        password: "password123",
      };

      const result = registerSchema.safeParse(validInput);

      expect(result.success).toBe(true);
    });

    it("Must failed if format email wrong or password < 6 character", () => {
      const invalidInput = {
        name: "A",
        email: "bukan-email",
        password: "123",
      };

      const result = registerSchema.safeParse(invalidInput);
      expect(result.success).toBe(false);
    });
  });

  describe("createOrderSchema", () => {
    it("Must Success if items at least 1 item with productId & quantity valid", () => {
      const validInput = {
        items: [
          {
            productId: 1,
            quantity: 1,
          },
        ],
      };

      const result = createOrderSchema.safeParse(validInput);
      expect(result.success).toBe(true);
    });

    it("Must be failed if items empty", () => {
      const invalidInput = {
        items: [
          {
            productId: 0,
            quantity: 0,
          },
        ],
      };
      const result = createOrderSchema.safeParse(invalidInput);
      expect(result.success).toBe(false);
    });
  });
});
