import { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";
import AppError from "../errors/app.error.js";
import { Prisma } from "@prisma/client";
import { logger } from "../config/logger.js";

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  if (err instanceof ZodError) {
    return res.status(400).json({
      success: false,
      error: "Validasi Gagal",
      details: err.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      })),
    });
  }

  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      success: false,
      error: err.message,
    });
  }

  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === "P2002") {
      return res
        .status(409)
        .json({ success: false, error: "Data sudah terdaftar(duplikat)" });
    } else if (err.code === "P2025") {
      return res
        .status(404)
        .json({ success: false, error: "Data tidak ditemukan" });
    } else if (err.code === "P2003") {
      return res.status(409).json({
        success: false,
        error: "Operasi ditolak karena relasi data masih digunakan",
      });
    }
  }

  logger.error(
    { err, method: req.method, url: req.originalUrl },
    "Unhandled Error",
  );
  return res.status(500).json({
    success: false,
    error: "Internal Server Error",
  });
};

export const notFoundHandler = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  next(
    new AppError(`Route ${req.method} ${req.originalUrl} tidak ditemukan`, 404),
  );
};
