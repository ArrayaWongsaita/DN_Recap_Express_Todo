import type { Request, Response } from "express";

const create = (req: Request, res: Response) => {
  res.status(200).json({ success: true, message: "create todo" });
};

const update = (req: Request, res: Response) => {
  res.status(200).json({ success: true, message: "update todo" });
};

const deleteTodo = (req: Request, res: Response) => {
  res.status(200).json({ success: true, message: "delete todo" });
};

const getAll = (req: Request, res: Response) => {
  res.status(200).json({ success: true, message: "getAll todo" });
};

const getById = (req: Request, res: Response) => {
  res.status(200).json({ success: true, message: "getById todo" });
};

export const todoController = {
  create,
  update,
  getAll,
  getById,
  delete: deleteTodo,
};
