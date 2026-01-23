import type { Request, Response } from "express";
import { loginSchema, registerSchema } from "../schemas/auth.schema.js";
import { prisma } from "../db/prisma.js";
import { compareHash, hashString } from "../libs/hash.lib.js";
import { HttpError } from "../exceptions/http.exception.js";
import { signToken, verifyToken } from "../libs/token.lib.js";
import { getUserInRequest } from "../utils/getUserInRequest.js";

// ----------------- login -----------------
const login = async (req: Request, res: Response) => {
  const data = loginSchema.parse(req.body);

  // find user by email
  const user = await prisma.user.findUnique({ where: { email: data.email } });

  if (!user) throw new HttpError("Invalid credentials", 401);

  // check password
  const isMatch = compareHash(data.password, user.password);
  if (!isMatch) throw new HttpError("Invalid credentials", 401);

  // create token
  const token = signToken({ userId: user.id, role: "user", email: user.email });

  res.json({
    success: true,
    message: "login successful",
    token,
  });
};

// ----------------- register -----------------
const register = async (req: Request, res: Response) => {
  // validate request body
  const data = registerSchema.parse(req.body);

  // hash password
  data.password = await hashString(data.password);

  // save user to database
  await prisma.user.create({ data });

  res.status(201).json({
    success: true,
    message: "register successful",
  });
};

// ----------------- get user profile -----------------
const getUserProfile = async (req: Request, res: Response) => {
  const userInRequest = getUserInRequest(req);

  const user = await prisma.user.findUnique({
    where: { id: userInRequest.userId },
  });

  if (!user) {
    throw new HttpError("User not found", 404);
  }

  const userWithoutPassword = { ...user, password: undefined };

  res.json({
    success: true,
    message: "userProfile retrieved successfully",
    data: userWithoutPassword,
  });
};

export const authController = { login, register, getUserProfile };
