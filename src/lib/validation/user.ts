import { z } from "zod";

export const userCreateSchema = z.object({
  username: z.string().trim().min(3, "Username must be at least 3 characters").max(100),
  namaLengkap: z.string().trim().min(1, "Name is required").max(150),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export type UserCreateInput = z.infer<typeof userCreateSchema>;

export const userEditSchema = z.object({
  username: z.string().trim().min(3, "Username must be at least 3 characters").max(100),
  namaLengkap: z.string().trim().min(1, "Name is required").max(150),
  password: z
    .string()
    .trim()
    .optional()
    .transform((v) => (v ? v : undefined))
    .refine((v) => !v || v.length >= 6, "Password must be at least 6 characters"),
});

export type UserEditInput = z.infer<typeof userEditSchema>;

export const csvRowSchema = z.object({
  username: z.string().trim().min(3, "Username must be at least 3 characters").max(100),
  namaLengkap: z.string().trim().min(1, "Name is required").max(150),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export type CsvRowInput = z.infer<typeof csvRowSchema>;
