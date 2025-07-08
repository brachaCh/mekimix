import { z } from "zod";

export const changePasswordSchema = z.object({
  oldPassword: z.string().min(8, "יש להזין סיסמה נוכחית"),
  newPassword: z
    .string()
    .min(8, "הסיסמה חייבת לפחות 8 תווים")
    .regex(/[A-Z]/, "הסיסמה חייבת לכלול אות גדולה")
    .regex(/[a-z]/, "הסיסמה חייבת לכלול אות קטנה")
    .regex(/[0-9]/, "הסיסמה חייבת לכלול מספר")
    .regex(/[^A-Za-z0-9]/, "הסיסמה חייבת לכלול תו מיוחד"),
});

export type ChangePasswordValues = z.infer<typeof changePasswordSchema>;
