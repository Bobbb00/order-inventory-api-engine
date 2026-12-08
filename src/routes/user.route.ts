import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { UserController } from "../controllers/user.controller.js";
import { UserRepository } from "../repository/user.repository.js";
import { UserService } from "../services/user.service.js";

const userRoutes = Router();
const userRepository = new UserRepository();
const userService = new UserService(userRepository);
const userController = new UserController(userService);

userRoutes.get("/profile", authMiddleware, userController.getProfile);

export default userRoutes;
