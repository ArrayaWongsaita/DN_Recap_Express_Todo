import type { Request, Response } from "express";
import { HttpError } from "../exceptions/http.exception.js";
import { registerSchema } from "../schemas/auth.schema.js";
import bcrypt from "bcrypt";
import { prisma } from "../db/prisma.js";

const login = (req: Request, res: Response) => {
  res.json({
    success: true,
    message: "login",
  });
};
const register = async (req: Request, res: Response) => {
  const data = registerSchema.parse(req.body);

  data.password = await bcrypt.hash(data.password, 11);

  await prisma.user.create({ data });

  console.log("data.password", data.password);
  res.json({
    success: true,
    message: "register",
  });
};
const getUserProfile = (req: Request, res: Response) => {
  res.json({
    success: true,
    message: "userProfile",
  });
};

export const authController = { login, register, getUserProfile };
