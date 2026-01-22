import type { Request, Response } from "express";
import { HttpError } from "../exceptions/http.exception.js";

const login = (req: Request, res: Response) => {
  res.json({
    success: true,
    message: "login",
  });
};
const register = (req: Request, res: Response) => {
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
