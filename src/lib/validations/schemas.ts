import { z } from "zod";

export const boardSchema = z.object({
  name: z.string().min(1, "Name is required").max(50),
});

export const columnSchema = z.object({
  name: z.string().min(1, "Name is required").max(50),
  boardId: z.string().uuid(),
});

export const taskSchema = z.object({
  title: z.string().min(1, "Title is required").max(100),
  description: z.string().max(500).optional().nullable(),
  priority: z.enum(["low", "medium", "high"]),
  dueDate: z.string().optional().nullable(),
  columnId: z.string().uuid(),
});

export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const signupSchema = z.object({
  displayName: z.string().min(2, "Display name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});
