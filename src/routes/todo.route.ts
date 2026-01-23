import { Router } from "express";
import { todoController } from "../controllers/todo.controller.js";
import { authenticateMiddleware } from "../middlewares/authenticate.middleware.js";

const todoRoute = Router();

todoRoute.use(authenticateMiddleware);
todoRoute.post("/", todoController.create);
todoRoute.get("/", todoController.getAll);
todoRoute.get("/:id", todoController.getById);
todoRoute.put("/:id", todoController.update);
todoRoute.delete("/:id", todoController.delete);

export { todoRoute };
