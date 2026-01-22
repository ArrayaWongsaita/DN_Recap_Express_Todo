import { Router } from "express";
import { todoController } from "../controllers/todo.controller.js";

const todoRoute = Router();

todoRoute.post("/", todoController.create);
todoRoute.get("/", todoController.getAll);
todoRoute.get("/:id", todoController.getById);
todoRoute.put("/:id", todoController.update);
todoRoute.delete("/:id", todoController.delete);

export { todoRoute };
