import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { HttpError } from "../../exceptions/http.exception.js";

export const jwtErrorMiddleware = (
  err: unknown,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  if (err instanceof jwt.JsonWebTokenError) {
    throw new HttpError("Invalid Token", 401);
  }

  if (err instanceof jwt.TokenExpiredError) {
    throw new HttpError("Token expired Please login again", 401);
  }

  // ถ้าไม่ใช่
  next(err);
};
