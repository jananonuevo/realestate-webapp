import { format } from 'date-fns'
import type { Appointment } from '../types'

export const checkHasAppointmentStatus = (date: Date, appointments: Appointment[] | undefined, status: 'Pending' | 'Confirmed'): boolean => {
  if (!appointments) return false
  const dateStr = format(date, 'yyyy-MM-dd')
  return appointments.some(app => app.preferred_date === dateStr && app.status === status)
}
