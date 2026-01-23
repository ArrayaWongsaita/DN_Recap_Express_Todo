import type { Request, Response } from "express";

import { loginSchema, registerSchema } from "../schemas/auth.schema.js";
import { prisma } from "../db/prisma.js";
import { compareHash, hashString } from "../libs/hash.lib.js";
import { signToken } from "../libs/token.lib.js";
import { HttpError } from "../exceptions/http.exception.js";
import { getUserInRequest } from "../utils/getUserInRequest.js";

const login = async (req: Request, res: Response) => {
  // 1 : validate schema
  const data = loginSchema.parse(req.body);

  // 2 : find user by email
  const user = await prisma.user.findUnique({ where: { email: data.email } });

  // 3 : check user === null
  if (!user) throw new HttpError("Invalid credentials", 401);

  // 4 : check password
  const isMatch = compareHash(data.password, user.password);
  if (!isMatch) throw new HttpError("Invalid credentials", 401);

  // 5 : create token
  const token = signToken({ userId: user.id, email: user.email, role: "user" });

  res.json({
    token,
    success: true,
    message: "login",
  });
};
const register = async (req: Request, res: Response) => {
  const data = registerSchema.parse(req.body);

  data.password = await hashString(data.password);

  await prisma.user.create({ data });

  res.json({
    success: true,
    message: "register",
  });
};
const getUserProfile = async (req: Request, res: Response) => {
  // 1 : get user in req form authenticate
  const userInRequest = getUserInRequest(req);

  // 2 : find user in db
  const user = await prisma.user.findUnique({
    where: { id: userInRequest.userId },
    omit: { password: true },
  });

  // send user
  res.json({
    data: user,
    success: true,
    message: "userProfile",
  });
};

export const authController = { login, register, getUserProfile };
