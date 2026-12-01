import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { UserController } from "../controllers/user.controller.js";

const userRoutes = Router();

userRoutes.get("/profile", authMiddleware, UserController.getProfile);

export default userRoutes;