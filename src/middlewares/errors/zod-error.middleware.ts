import type { NextFunction, Request, Response } from "express";
import z, { ZodError } from "zod";
import { HttpError } from "../../exceptions/http.exception.js";

export const zodErrorMiddleware = (
  err: unknown,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  if (err instanceof ZodError) {
    const details = z.flattenError(err);
    const message = details.formErrors[0] || "Validation Error";
    throw new HttpError(message, 400, details.fieldErrors);
  }

  next(err); // ถ้าไม่ใช้
};
