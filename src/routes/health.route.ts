import { Router } from "express";
import { prisma } from "../config/prisma.js";
import { redis } from "../config/redis.js";

const healthRoutes = Router();

healthRoutes.get("/", async (req, res) => {
  let dbStatus = "disconnected";
  let redisStatus = "disconnected";

  try {
    await prisma.$queryRaw`SELECT 1`;
    dbStatus = "connected";
  } catch {}

  try {
    await redis.ping();
    redisStatus = "connected";
  } catch {}

  const isHealthy = dbStatus === "connected";

  res.status(isHealthy ? 200 : 503).json({
    status: isHealthy ? "ok" : "error",
    message: isHealthy
      ? "Capstone RESTful API Engine is Healthy!"
      : "Database connection failed",
    service: {
      database: dbStatus,
      redis: redisStatus,
    },
    metrics: {
      uptimeSeconds: Math.floor(process.uptime()),
      memoryUsageMB: Math.round(process.memoryUsage().rss / 1024 / 1024),
    },
    timestamp: new Date().toISOString(),
  });
});

export default healthRoutes;
