import { z } from 'zod'

export const BaseContactSchema = z.object({
  email: z.string().email('Invalid email address'),
  contact_number: z.string().regex(/^\d+$/, "Must be a valid number").min(7, "Must be at least 7 digits"),
})
