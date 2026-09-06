import { z } from 'zod'

export const ProjectSchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  description: z.string().nullable(),
  type: z.string(),
  price: z.number().optional(),
  location: z.string().nullable(),
  image_url: z.string().url().optional().or(z.literal('')),
  image_urls: z.array(z.string().url())
})

export type Project = z.infer<typeof ProjectSchema>
