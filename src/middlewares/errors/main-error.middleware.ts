import type { NextFunction, Request, Response } from "express";
import { HttpError } from "../../exceptions/http.exception.js";

export const mainErrorMiddleware = (
  err: unknown,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  console.log(err);
  let message = "internal server error";
  let statusCode = 500;
  let detail = null;

  if (err instanceof Error) {
    message = err.message;
  }
  if (err instanceof HttpError) {
    message = err.message;
    statusCode = err.statusCode;
    detail = err.details;
  }
  res.status(statusCode).json({
    success: false,
    message,
    statusCode,
    detail,
    path: req.originalUrl,
    method: req.method,
  });
};
