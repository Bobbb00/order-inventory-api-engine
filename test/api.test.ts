import request from "supertest";
import { beforeAll, describe, expect, it, vi } from "vitest";
import app from "../src/app.js";
import jwt from "jsonwebtoken";

vi.mock("../src/config/prisma.js", () => ({
  prisma: {
    user: { findUniqe: vi.fn(), create: vi.fn() },
    product: { findMany: vi.fn(), count: vi.fn(), findUnique: vi.fn() },
    order: { findMany: vi.fn() },
    orderItem: { findFirst: vi.fn() },
    $queryRaw: vi.fn().mockResolvedValue([1]),
  },
}));

vi.mock("../src/config/redis.js", () => ({
  redis: {
    ping: vi.fn().mockResolvedValue("PONG"),
    get: vi.fn().mockResolvedValue(null),
    set: vi.fn(),
    keys: vi.fn().mockResolvedValue([]),
    del: vi.fn(),
  },
}));

describe("API Integration Tests (Supertest", () => {
  beforeAll(() => {
    process.env.JWT_SECRET = process.env.JWT_SECRET || "ci-test-secret";
  });

  it("GET /health must be return 200 OK", async () => {
    const res = await request(app).get("/health");
    expect(res.status).toBe(200);
    expect(res.body.status).toBe("ok");
  });

  it("GET /api/users/profile without token must be return 401", async () => {
    const res = await request(app).get("/api/users/profile");
    expect(res.status).toBe(401);
    expect(res.body.success).toBe(false);
  });

  it("POST /api/auth/register with body not valid (example: wrong email", async () => {
    const res = await request(app).post("/api/auth/register");
    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });

  it("test RBAC", async () => {
    const fakeToken = jwt.sign(
      {
        id: 1,
        email: "c@example.com",
        role: "CUSTOMER",
      },
      process.env.JWT_SECRET as string,
    );

    const res = await request(app)
      .post("/api/products")
      .set("Authorization", `Bearer ${fakeToken}`)
      .send({ name: "Keyboard", price: 500000, stock: 10 });

    expect(res.status).toBe(403);
    expect(res.body.success).toBe(false);
  });
});
