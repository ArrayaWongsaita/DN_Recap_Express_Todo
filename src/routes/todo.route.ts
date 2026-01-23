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

// todoRoute.post("/", authenticateMiddleware, todoController.create);
// todoRoute.get("/", authenticateMiddleware, todoController.getAll);
// todoRoute.get("/:id", authenticateMiddleware, todoController.getById);
// todoRoute.put("/:id", authenticateMiddleware, todoController.update);
// todoRoute.delete("/:id", authenticateMiddleware, todoController.delete);

export { todoRoute };
