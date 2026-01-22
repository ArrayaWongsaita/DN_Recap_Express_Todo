import type { Request, Response } from "express";
import { HttpError } from "../exceptions/http.exception.js";

export const notFoundMiddleware = () => {
  throw new HttpError("path not found", 404);
};
