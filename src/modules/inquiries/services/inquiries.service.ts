import { supabase } from '@/shared/lib/supabase'
import type { InquiryFormValues, Inquiry } from '../types'

export const submitInquiry = async (data: InquiryFormValues) => {
  try {
    const { error } = await supabase
      .from('inquiries')
      .insert([{
        firstname: data.firstname,
        lastname: data.lastname,
        email: data.email,
        contact_number: data.contact_number,
        project_id: data.project_id || null,
        message: data.message,
        help_options: data.help_options,
      }])

    if (error) throw error
    console.info('Inquiry submitted successfully', data.email)
    return { success: true }
  } catch (err) {
    console.error('Failed to submit inquiry:', err)
    throw err
  }
}

export const getInquiries = async (): Promise<Inquiry[]> => {
  const { data, error } = await supabase
    .from('inquiries')
    .select(`
      *,
      projects (
        name
      )
    `)
    .order('created_at', { ascending: false })

  if (error) throw error
  return data || []
}
export const updateInquiry = async (id: string, data: Partial<InquiryFormValues>) => {
  const { error } = await supabase
    .from('inquiries')
    .update({
      firstname: data.firstname,
      lastname: data.lastname,
      email: data.email,
      contact_number: data.contact_number,
      project_id: data.project_id || null,
      message: data.message,
      help_options: data.help_options,
    })
    .eq('id', id)

  if (error) throw error
  return { success: true }
}

export const deleteInquiry = async (id: string) => {
  const { error } = await supabase
    .from('inquiries')
    .delete()
    .eq('id', id)

  if (error) throw error
  return { success: true }
}
