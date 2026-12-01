import { Request, Response, NextFunction } from "express";
import { loginSchema, registerSchema } from "../validation/auth.validation.js";
import { AuthService } from "../services/auth.service.js";

export class AuthControllers {
    static async Register(req: Request, res: Response, next: NextFunction) {
        try {
            const userRegister = registerSchema.parse(req.body);
            const user = await AuthService.register(userRegister);
            res.status(201).json({
                success: true,
                message: "User berhasil dibuat",
                data: user,
            })
        } catch(error) {
            next(error)
        }
    }

    static async Login(req: Request, res: Response, next: NextFunction) {
        try {
            const userLogin = loginSchema.parse(req.body); 
            const token = await AuthService.login(userLogin);

        res.status(200).json({
            success: true,
            message: "Login Berhasil",
            data: {token}
        })


        } catch(error) {
            next(error);
        }
    }
}