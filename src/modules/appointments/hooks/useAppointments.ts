import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'react-hot-toast'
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
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: 'Pending' | 'Confirmed' }) =>
      updateAppointmentStatus(id, status),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['admin-appointments'] })
      queryClient.invalidateQueries({ queryKey: ['booked-dates'] })
      toast.success(
        variables.status === 'Confirmed'
          ? 'Appointment confirmed successfully'
          : 'Appointment confirmation undone',
      )
    },
    onError: (error: unknown, variables) => {
      const fallbackMessage =
        variables.status === 'Confirmed'
          ? 'Failed to confirm appointment'
          : 'Failed to undo appointment confirmation'
      const message = error instanceof Error ? error.message : fallbackMessage
      toast.error(message)
    },
  })
}
