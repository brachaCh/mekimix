import { z } from 'zod'

export const loginSchema = z.object({
  email: z.string({required_error:"חובה להכניס כתובת מייל"}).nonempty("חובה להכניס כתובת מייל").email("כתובת מייל לא תקנית"),
  password: z.string({required_error:"חובה להכניס סיסמא"}).min(1,"חובה להכניס סיסמא")
})

export type loginInput = z.infer<typeof loginSchema>;
