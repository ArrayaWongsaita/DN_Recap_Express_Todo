import bcrypt from "bcrypt";
import { env } from "../config/env.config.js";

export async function hashString(str: string) {
  return await bcrypt.hash(str, env.SALT_ROUNDS);
}

export async function compareHash(str: string, hash: string) {
  return await bcrypt.compare(str, hash);
}
