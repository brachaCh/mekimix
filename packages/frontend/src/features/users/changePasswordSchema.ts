import { z } from "zod";

export const changePasswordSchema = z.object({
  oldPassword: z.string().min(8, "Current password is required"),
  newPassword: z
    .string()
    .min(8, "Password must be at least 8 characters long")
    .regex(/[A-Z]/, "Password must include at least one uppercase letter")
    .regex(/[a-z]/, "Password must include at least one lowercase letter")
    .regex(/[0-9]/, "Password must include at least one number")
    .regex(/[^A-Za-z0-9]/, "Password must include at least one special character"),
});

export type ChangePasswordValues = z.infer<typeof changePasswordSchema>;
