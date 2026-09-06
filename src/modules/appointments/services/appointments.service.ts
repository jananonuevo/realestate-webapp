// Appointment data service: validates availability, persists bookings, and syncs confirmed appointments with Google Calendar.
import { supabase } from '@/shared/lib/supabase'
import type { AppointmentFormValues, Appointment } from '../types'
import { createGoogleCalendarEvent, deleteGoogleCalendarEvent } from '@/shared/utils/google-calendar'

// Checks whether a confirmed appointment already occupies the requested slot.
export const checkAvailability = async (date: string, time: string) => {
  const { data, error } = await supabase
    .from('appointments')
    .select('id')
    .eq('preferred_date', date)
    .eq('preferred_time', time)
    .eq('status', 'Confirmed')

  if (error) throw error
  return data.length === 0 // true if available
}

// Books a new appointment as pending so Google Calendar sync only happens during admin confirmation.
export const bookAppointment = async (data: AppointmentFormValues) => {
  // 1. Check double booking
  const isAvailable = await checkAvailability(data.preferred_date, data.preferred_time)
  if (!isAvailable) {
    throw new Error("This timeslot is already booked. Please select another date or time.")
  }

  const { error } = await supabase
    .from('appointments')
    .insert([{
      name: data.name,
      email: data.email,
      contact_number: parseInt(data.contact_number, 10),
      preferred_date: data.preferred_date,
      preferred_time: data.preferred_time,
      notes: data.notes,
      status: 'Pending'
    }])

  if (error) throw error

  return { success: true }
}

// Returns confirmed dates for calendar visual states.
export const fetchBookedDates = async (): Promise<Date[]> => {
  const { data, error } = await supabase
    .from('appointments')
    .select('preferred_date')
    .in('status', ['Confirmed'])

  if (error) throw error
  return data.map((appointment: Pick<Appointment, 'preferred_date'>) => new Date(appointment.preferred_date + 'T00:00:00'))
}

// Loads all appointment rows for the admin calendar/list view.
export const getAllAppointments = async (): Promise<Appointment[]> => {
  const { data, error } = await supabase
    .from('appointments')
    .select('*')
    .order('preferred_date', { ascending: false })

  if (error) throw error
  return data || []
}

// Confirms appointments by creating a Google event; undo deletes the stored event before reverting status.
export const updateAppointmentStatus = async (id: string, status: 'Confirmed' | 'Pending') => {
  const { data: appointment, error: fetchError } = await supabase
    .from('appointments')
    .select('*')
    .eq('id', id)
    .single()

  if (fetchError) throw fetchError

  if (status === 'Confirmed') {
    const googleEventId = await createGoogleCalendarEvent(appointment)
    const { error } = await supabase
      .from('appointments')
      .update({ status, google_event_id: googleEventId })
      .eq('id', id)

    if (error) throw error

    return { success: true }
  }

  if (appointment.google_event_id) {
    await deleteGoogleCalendarEvent(appointment.google_event_id)
  }

  const { error } = await supabase
    .from('appointments')
    .update({ status, google_event_id: null })
    .eq('id', id)

  if (error) throw error

  return { success: true }
}
