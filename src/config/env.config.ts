import z from "zod";
import { envSchema } from "../schemas/env.schema.js";
// import "dotenv/config";

const { success, data, error } = envSchema.safeParse(process.env);

if (success === false) {
  console.error(z.prettifyError(error));
  process.exit(1); // ให้ program หยุดทำงาน
}

export const env = data;
