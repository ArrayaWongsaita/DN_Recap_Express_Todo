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
      case "P2002":
        if (
          err?.meta &&
          typeof err.meta === "object" &&
          "modelName" in err.meta
        ) {
          throw new HttpError(
            `Duplicate Key Error: ${err.meta.modelName}`,
            409,
          );
        }

      case "P2025":
        throw new HttpError("Record not found", 404);
      default: {
        throw new HttpError("Database Error", 500, { code: err.code });
      }
    }
  }
  next(err);
};
