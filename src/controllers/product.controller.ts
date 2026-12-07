import { NextFunction, Request, Response } from "express";
import {
  ProductQuerySchema,
  createProductSchema,
  updateProductSchema,
} from "../validation/product.validation.js";
import { ProductService } from "../services/product.service.js";
import AppError from "../errors/app.error.js";

export class ProductController {
  constructor(private readonly productService: ProductService) {}
  getAllProduct = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const products = ProductQuerySchema.parse(req.query);
      const getAllProduct = await this.productService.getAllProduct(products);
      res.status(200).json({
        success: true,
        message: "Success",
        data: getAllProduct,
      });
    } catch (error) {
      next(error);
    }
  };
  getById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = Number(req.params.id);
      if (isNaN(id) || id <= 0) {
        throw new AppError("ID produk tidak valid", 400);
      }
      const productId = await this.productService.getByIdProduct(id);
      res.status(200).json({
        success: true,
        message: "success",
        data: productId,
      });
    } catch (error) {
      next(error);
    }
  };

  create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const createProduct = createProductSchema.parse(req.body);
      const product = await this.productService.createProduct(createProduct);
      res.status(201).json({
        success: true,
        message: "Produk berhasil dibuat",
        data: product,
      });
    } catch (error) {
      next(error);
    }
  };

  update = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = Number(req.params.id);
      if (isNaN(id) || id <= 0) {
        throw new AppError("ID tidak valid", 400);
      }
      const product = updateProductSchema.parse(req.body);
      const updateProduct = await this.productService.updateProduct(
        product,
        id,
      );
      res.status(200).json({
        success: true,
        message: "Produk berhasil diupdate",
        data: updateProduct,
      });
    } catch (error) {
      next(error);
    }
  };

  delete = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = Number(req.params.id);
      if (isNaN(id) || id <= 0) {
        throw new AppError("ID tidak valid", 400);
      }
      const productDelete = await this.productService.deleteProduct(id);
      res.status(200).json({
        success: true,
        message: "Produk berhasil dihapus",
        data: productDelete,
      });
    } catch (error) {
      next(error);
    }
  };
}
