import z from "zod";

export const authorizationHeaderSchema = z
  .string("missing authorization header")
  .refine((v) => v.startsWith("Bearer "), "invalid authorization scheme")
  .transform((v) => v.replace("Bearer ", ""))
  .refine((token) => token.length > 0, "JSON web token is missing");
