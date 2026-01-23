import z from "zod";

export const authorizationHeaderSchema = z
  .string("missing authorization header")
  .refine((v) => v.startsWith("Bearer "), "invalid authorization schema")
  .transform((v) => v.replace("Bearer ", ""))
  .refine((token) => token.length > 0, "Json web token is missing");
