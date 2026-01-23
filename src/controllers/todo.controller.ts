import type { Request, Response } from "express";
import { createTodoSchema, updateTodoSchema } from "../schemas/todo.schema.js";
import { getUserInRequest } from "../utils/getUserInRequest.js";
import { prisma } from "../db/prisma.js";
import { idParamSchema } from "../schemas/params.schema.js";

const create = async (req: Request, res: Response) => {
  const data = createTodoSchema.parse(req.body);

  const user = getUserInRequest(req);

  const todo = await prisma.todo.create({
    data: { ...data, userId: user.userId },
  });
  res.status(200).json({ success: true, message: "create todo ", todo });
};

const update = async (req: Request, res: Response) => {
  const { id } = idParamSchema.parse(req.params);
  const data = updateTodoSchema.parse(req.body);
  const user = getUserInRequest(req);

  const newData = await prisma.todo.update({
    where: { id_userId: { id, userId: user.userId } },
    data,
  });

  res.status(200).json({ success: true, message: "update todo", newData });
};

const deleteTodo = async (req: Request, res: Response) => {
  const { id } = idParamSchema.parse(req.params);
  const user = getUserInRequest(req);

  await prisma.todo.delete({
    where: { id_userId: { id, userId: user.userId } },
  });

  res.status(200).json({ success: true, message: "delete todo" });
};

const getAll = async (req: Request, res: Response) => {
  const user = getUserInRequest(req);

  const todos = await prisma.todo.findMany({
    where: { userId: user.userId },
  });

  res.status(200).json({ success: true, message: "getAll todo", data: todos });
};

const getById = async (req: Request, res: Response) => {
  const { id } = idParamSchema.parse(req.params);
  const user = getUserInRequest(req);

  const todo = await prisma.todo.findUnique({
    where: { id_userId: { id, userId: user.userId } },
  });

  res.status(200).json({ success: true, message: "getById todo", data: todo });
};

export const todoController = {
  create,
  update,
  getAll,
  getById,
  delete: deleteTodo,
};
