import type { NextFunction, Request, Response } from "express";
import { PrismaClientKnownRequestError } from "../../db/generated/prisma/internal/prismaNamespace.js";
import { HttpError } from "../../exceptions/http.exception.js";

export const prismaErrorMiddleware = (
  err: unknown,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  if (err instanceof PrismaClientKnownRequestError) {
    switch (err.code) {
      default: {
        throw new HttpError("Database Error", 500, { code: err.code });
      }
    }
  }

  next(err);
};
