// server/src/libs/hash.lib.js

import bcrypt from "bcrypt";
import { env } from "../configs/env.config.js";

export async function hashString(str: string) {
  return await bcrypt.hash(str, env.SALT_ROUNDS);
}

export async function compareHash(str: string, hash: string) {
  return await bcrypt.compare(str, hash);
}
