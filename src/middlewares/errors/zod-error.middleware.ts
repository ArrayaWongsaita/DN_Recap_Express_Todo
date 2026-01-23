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
    const detail = z.flattenError(err).fieldErrors;
    throw new HttpError("Validation Error", 400, detail);
  }

  next(err); // ถ้าไม่ใช้
};
