import { Router } from "express";
import { AuthControllers } from "../controllers/auth.controllers.js";

const authRouter = Router();

authRouter.post("/register", AuthControllers.Register);
authRouter.post("/login", AuthControllers.Login);

export default authRouter;