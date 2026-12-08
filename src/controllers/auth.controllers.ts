import { Request, Response, NextFunction } from "express";
import { loginSchema, registerSchema } from "../validation/auth.validation.js";
import { AuthService } from "../services/auth.service.js";

export class AuthControllers {
  constructor(private readonly authService: AuthService) {}
  Register = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userRegister = registerSchema.parse(req.body);
      const user = await this.authService.register(userRegister);
      res.status(201).json({
        success: true,
        message: "User berhasil dibuat",
        data: user,
      });
    } catch (error) {
      next(error);
    }
  };

  Login = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userLogin = loginSchema.parse(req.body);
      const token = await this.authService.login(userLogin);

      res.status(200).json({
        success: true,
        message: "Login Berhasil",
        data: { token },
      });
    } catch (error) {
      next(error);
    }
  };
}
