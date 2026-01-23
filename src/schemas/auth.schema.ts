import z from "zod";

const userSchema = z.object({
  user: z.string().optional(),
  email: z.email(),
  password: z.string().min(3),
});

export const registerSchema = userSchema.omit({ user: true });
export const loginSchema = userSchema.omit({ user: true });

// export const loginSchema = registerSchema.omit({
//   user: true,
// });
