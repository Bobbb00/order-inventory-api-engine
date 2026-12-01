import { NextFunction, Request, Response } from "express";
import AppError from "../errors/app.error.js";
import { UserService } from "../services/user.service.js";

export class UserController {
    static async getProfile(req: Request, res: Response, next: NextFunction) {
        try {
            const userId = req.user?.id;
            if(!userId) {
                throw new AppError("User tidak ditemukan", 401);
            }
            const user = await UserService.getProfile(userId);
            res.status(200).json({
                success: true,
                message: "Profile berhasil ditampilkan",
                data: user
            })
        } catch(error){
            next(error);
        }
    }
}