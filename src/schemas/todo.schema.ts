import z from "zod";

const baseTodoSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().optional().nullable().default(null),
  isCompleted: z.boolean().default(false),
});

export const createTodoSchema = baseTodoSchema;

export const updateTodoSchema = baseTodoSchema;
