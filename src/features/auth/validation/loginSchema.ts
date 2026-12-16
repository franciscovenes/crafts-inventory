import * as z from "zod";

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, { error: "Email is required" })
    .pipe(z.email({ error: "Must be a valid email" })),
  password: z
    .string({ error: "Password must be a string" })
    .min(1, { error: "Password is required" }),
});

export type LoginPayload = z.infer<typeof loginSchema>;
