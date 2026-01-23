// server/src/libs/jwt.lib.js

import jwt, { type JwtPayload, type SignOptions } from "jsonwebtoken";
import { env } from "../configs/env.config.js";

export function signToken(payload: JwtPayload, options: SignOptions = {}) {
  return jwt.sign(payload, env.JWT_SECRET, {
    algorithm: "HS256",
    expiresIn: env.JWT_EXPIRES_IN,
    ...options,
  });
}

export function verifyToken(token: string): JwtPayload {
  const decoded = jwt.verify(token, env.JWT_SECRET);
  if (typeof decoded === "string") {
    throw new Error("Invalid token payload");
  }
  return decoded;
}
