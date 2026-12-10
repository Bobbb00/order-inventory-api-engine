import { Router } from "express";
import { AuthControllers } from "../controllers/auth.controllers.js";
import { AuthRepository } from "../repository/auth.repository.js";
import { AuthService } from "../services/auth.service.js";
import { authLimiter } from "../middlewares/rateLimit.middleware.js";

const authRouter = Router();
const authRepo = new AuthRepository();
const authService = new AuthService(authRepo);
const authController = new AuthControllers(authService);

authRouter.post("/register", authLimiter, authController.Register);
authRouter.post("/login", authLimiter, authController.Login);

export default authRouter;
