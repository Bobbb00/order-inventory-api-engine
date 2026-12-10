import rateLimit from "express-rate-limit";

export const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: "Terlalu banyak request, silahkan coba lagi nanti.",
  },
});

export const authLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 5,
  message: {
    success: false,
    error: "Terlalu banyak percobaan login/register, tunggu 1 menit.",
  },
});
