import { Router } from "express";
import { authController } from "../controllers/auth.controller.js";

const authRoute = Router();

authRoute.post("/register", authController.register);
authRoute.post("/login", authController.login);
authRoute.get("/me", authController.getUserProfile);

export { authRoute };
