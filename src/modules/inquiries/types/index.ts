import { z } from 'zod'
import { BaseContactSchema } from '@/shared/lib/schemas'

export const InquirySchema = BaseContactSchema.extend({
  // Use .trim() to prevent "  " from passing the .min(2) check
  firstname: z.string().trim().min(2, 'First name is required'),
  lastname: z.string().trim().min(2, 'Last name is required'),
  project_id: z.string().uuid('Please select a valid project').optional(),
  help_options: z.array(z.string()).min(1, 'Please select at least one option'),
  message: z.string().optional(),
})

// This is your "Source of Truth" for the form
export type InquiryFormValues = z.infer<typeof InquirySchema>;

// Extend the schema for the database/response version
export interface Inquiry extends InquiryFormValues {
  id: string
  email: string
  contact_number: string // Changed to string
  created_at: string
  projects?: {
    name: string
  }
}

export const HELP_OPTIONS = [
  { id: 'Buyer', label: "I'm ready to buy a unit!" },
  { id: 'Appointment', label: "I want to have an online appointment" },
  { id: 'Computation', label: "I want to see an example computation" },
  { id: 'Others', label: "I have other questions" }
] as const; // Added 'as const' for literal type narrowing