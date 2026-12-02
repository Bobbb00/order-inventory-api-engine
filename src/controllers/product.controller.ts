import { NextFunction, Request, Response } from "express";
import { ProductQuerySchema, createProductSchema, updateProductSchema } from "../validation/product.validation.js";
import { ProductService } from "../services/product.service.js";
import AppError from "../errors/app.error.js";

export class ProductController {
    static async getAllProduct(req: Request, res: Response, next: NextFunction) {
        try {
            const products = ProductQuerySchema.parse(req.query);
            const getAllProduct = await ProductService.getAllProduct(products);
            res.status(200).json({
                success: true,
                message: "Success",
                data: getAllProduct
            })
        } catch(error){
            next(error);
        }
    }
    static async getById(req: Request, res: Response, next: NextFunction) {
        try {
            const id = Number(req.params.id);
            if(isNaN(id) || id <= 0 ) {
                throw new AppError("ID produk tidak valid", 400)
            }
            const productId = await ProductService.getByIdProduct(id);
            res.status(200).json({
                success: true,
                message: "success",
                data: productId
            })
        } catch(error) {
            next(error);
        }
    }

    static async create(req:Request, res: Response, next: NextFunction) {
        try {
            const createProduct = createProductSchema.parse(req.body);
            const product = await ProductService.createProduct(createProduct);
            res.status(201).json({
                success: true,
                message: "Produk berhasil dibuat",
                data: product
            })
        } catch(error) {
            next(error);
        }
    }

    static async update(req: Request, res: Response, next: NextFunction) {
        try {
            const id = Number(req.params.id);
            if(isNaN(id) || id <= 0 ) {
                throw new AppError("ID tidak valid", 400);
            }
            const product = updateProductSchema.parse(req.body);
            const updateProduct = await ProductService.updateProduct(product, id); 
            res.status(200).json({
                success: true,
                message: "Produk berhasil diupdate",
                data: updateProduct
            })
        } catch(error){
            next(error)
        }
    }
    
    static async delete(req: Request, res: Response, next: NextFunction) {
        try {
            const id = Number(req.params.id);
            if(isNaN(id) || id <= 0 ) {
                throw new AppError("ID tidak valid", 400);
            }
            const productDelete = await ProductService.deleteProduct(id);
            res.status(200).json({
                success: true,
                message: "Produk berhasil dihapus",
                data: productDelete
            })
        } catch(error){
            next(error);
        }
    }
}