import { Router } from "express";
import { authController } from "../controllers/auth.controller.js";
import { authenticateMiddleware } from "../middlewares/authenticate.middleware.js";

const authRoute = Router();

authRoute.post("/register", authController.register);
authRoute.post("/login", authController.login);
authRoute.get("/me", authenticateMiddleware, authController.getUserProfile);

export { authRoute };
