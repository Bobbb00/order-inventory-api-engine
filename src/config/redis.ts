import { Redis } from "ioredis";
import { logger } from "./logger.js";

export const redis = new Redis(
  process.env.REDIS_URL || "redis://localhost:6379",
  {
    lazyConnect: true,
    maxRetriesPerRequest: 1,
  },
);

redis.on("error", (err) => {
  logger.warn({ err: err.message }, "Redis warning (fallback to DB)");
});
