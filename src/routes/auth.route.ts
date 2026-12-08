import { Router } from "express";
import { AuthControllers } from "../controllers/auth.controllers.js";
import { AuthRepository } from "../repository/auth.repository.js";
import { AuthService } from "../services/auth.service.js";

const authRouter = Router();
const authRepo = new AuthRepository();
const authService = new AuthService(authRepo);
const authController = new AuthControllers(authService);

authRouter.post("/register", authController.Register);
authRouter.post("/login", authController.Login);

export default authRouter;
