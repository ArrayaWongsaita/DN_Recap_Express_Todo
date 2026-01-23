import type { Request, Response } from "express";
import { createTodoSchema, updateTodoSchema } from "../schemas/todo.schema.js";
import { getUserInRequest } from "../utils/getUserInRequest.js";
import { prisma } from "../db/prisma.js";
import { idParamsSchema } from "../schemas/params.schema.js";
import { HttpError } from "../exceptions/http.exception.js";

const create = async (req: Request, res: Response) => {
  const data = createTodoSchema.parse(req.body);

  const user = getUserInRequest(req);

  const todo = await prisma.todo.create({
    data: { ...data, userId: user.userId },
  });

  res.status(200).json({ data: todo, success: true, message: "create todo" });
};

const update = async (req: Request, res: Response) => {
  const { id } = idParamsSchema.parse(req.params);
  const data = updateTodoSchema.parse(req.body);
  const user = getUserInRequest(req);

  const updatedData = await prisma.todo.update({
    where: { id: id, userId: user.userId },
    data,
  });

  res
    .status(200)
    .json({ data: updatedData, success: true, message: "update todo" });
};

const deleteTodo = async (req: Request, res: Response) => {
  const { id } = idParamsSchema.parse(req.params);
  const user = getUserInRequest(req);
  // delete data in db
  await prisma.todo.delete({ where: { id: id, userId: user.userId } });

  res.status(200).json({ success: true, message: "delete todo" });
};

const getAll = async (req: Request, res: Response) => {
  const user = getUserInRequest(req);
  const todos = await prisma.todo.findMany({ where: { userId: user.userId } });
  res.status(200).json({ data: todos, success: true, message: "getAll todo" });
};

const getById = async (req: Request, res: Response) => {
  const { id } = idParamsSchema.parse(req.params);
  const user = getUserInRequest(req);
  const todo = await prisma.todo.findUnique({
    where: { id: id, userId: user.userId },
  });

  if (!todo) throw new HttpError("Todo not found", 404);

  res.status(200).json({ data: todo, success: true, message: "getById todo" });
};

export const todoController = {
  create,
  update,
  getAll,
  getById,
  delete: deleteTodo,
};
