import type { NextFunction, Request, Response } from "express";
import { authorizationHeaderSchema } from "../schemas/token.schema.js";
import { HttpError } from "../exceptions/http.exception.js";
import z, { success } from "zod";
import { verifyToken } from "../libs/token.lib.js";

export function authenticateMiddleware(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const {
    success,
    error,
    data: token,
  } = authorizationHeaderSchema.safeParse(req.headers.authorization);

  if (!success) {
    const message = z.flattenError(error).formErrors[0] || "Unauthorized";
    throw new HttpError(message, 401);
  }

  const jwtPayload = verifyToken(token);

  req.user = jwtPayload;

  next();
}
