import { z } from 'zod'

export const loginSchema = z.object({
  email: z.string({required_error:"email is required"}).email("Invalid email"),
  password: z.string({required_error:"password is required"}).min(1,"password is required")
})

export type loginInput = z.infer<typeof loginSchema>;