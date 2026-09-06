import { useMutation, useQuery } from '@tanstack/react-query'
import { bookAppointment, fetchBookedDates, getAllAppointments, updateAppointmentStatus } from '../services/appointments.service'

export const useBookAppointment = () => {
  return useMutation({
    mutationFn: bookAppointment,
  })
}

export const useBookedDates = () => {
  return useQuery({
    queryKey: ['booked-dates'],
    queryFn: fetchBookedDates
  })
}

export const useAdminAppointments = () => {
  return useQuery({
    queryKey: ['admin-appointments'],
    queryFn: getAllAppointments
  })
}

export const useUpdateAppointmentStatus = () => {
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: 'Pending' | 'Confirmed' }) =>
      updateAppointmentStatus(id, status),
  })
}
