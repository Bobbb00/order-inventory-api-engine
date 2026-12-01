import { NextFunction, Request, Response } from "express";
import AppError from "../errors/app.error.js";
import jwt from "jsonwebtoken";
import type { UserPayload } from "../types/express.js";
import { Role } from "@prisma/client";

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
    try {
            const authGuard = req.headers.authorization;
            const [scheme, token] = authGuard?.split(" ")??[];
            if(scheme !== "Bearer" ||  !token) {
                throw new AppError("Akses ditolak, token tidak valid atau tidak ditemukan",401);
            }
            
            const decoded = jwt.verify(
                token,
                process.env.JWT_SECRET as string
            ) as UserPayload;
            req.user = decoded;
            next()
        } catch(error){
            if(error instanceof jwt.TokenExpiredError) {
                return next(new AppError("Akses ditolak, Token kadaluwarsa", 401));
            } else if(error instanceof jwt.JsonWebTokenError) {
                return next(new AppError("Akses ditolak, Token tidak valid", 401));
            } else {
                next(error);
            }
        }
}

export const roleGuard = (...allowedRoles: Role[]) => {
    return ( req: Request, res: Response, next: NextFunction) => {
        try {
            const user = req.user;
            if(!user || !allowedRoles.includes(user.role)) {
                throw new AppError("Akses ditolak: Anda tidak memiliki izin", 403);
            }
            next();
        }catch(error){
            next(error);
        }
    }
}