import type { Request } from "express";
import { HttpError } from "../exceptions/http.exception.js";
import jwt, { type JwtPayload } from "jsonwebtoken";
export const getUserInRequest = (req: Request): JwtPayload => {
  const user = req.user;
  if (!user) throw new HttpError("User not found in request", 500);
  return user;
};
