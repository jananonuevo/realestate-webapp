import { z } from 'zod'
import { BaseContactSchema } from '@/shared/lib/schemas'

// Appointment schemas and types shared by public booking and admin appointment management.
export const AppointmentSchema = BaseContactSchema.extend({
  name: z.string().min(2, 'Name is required'),
  preferred_date: z.string().refine((val) => !isNaN(Date.parse(val)), 'Invalid date'),
  preferred_time: z.string().min(1, 'Preferred time is required'),
  notes: z.string().optional(),
})

export type AppointmentFormValues = z.infer<typeof AppointmentSchema>;

export interface Appointment {
  id: string
  name: string
  email: string
  contact_number: number
  preferred_date: string
  preferred_time: string
  notes?: string
  status: 'Pending' | 'Confirmed'
  google_event_id?: string | null
  created_at: string
}
