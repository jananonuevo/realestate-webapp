// Public appointment form used inside the contact page booking dialog.
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { AppointmentSchema, type AppointmentFormValues } from '../types'
import { useBookAppointment } from '../hooks/useAppointments'
import { useState } from 'react'

export const AppointmentForm = () => {
  const [success, setSuccess] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const { mutateAsync: book, isPending } = useBookAppointment()

  const { register, handleSubmit, formState: { errors }, reset } = useForm<AppointmentFormValues>({
    resolver: zodResolver(AppointmentSchema),
  })

  const onSubmit = async (data: AppointmentFormValues) => {
    try {
      setSubmitError(null)
      await book(data)
      setSuccess(true)
      reset()
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to book appointment'
      setSubmitError(message)
    }
  }

  if (success) {
    return (
      <div className="p-8 text-center bg-primary/10 rounded-xl border border-primary/20">
        <h3 className="text-2xl font-bold text-primary mb-2">Booking Confirmed!</h3>
        <p className="text-muted-foreground">Your appointment request has been received. We will contact you to finalize the details.</p>
        <button
          onClick={() => setSuccess(false)}
          className="mt-6 text-sm font-medium text-primary hover:underline"
        >
          Book another appointment
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 bg-card p-6 md:p-8 rounded-xl border shadow-sm">
      {submitError && (
        <div className="p-4 bg-destructive/10 text-destructive rounded-md text-sm">
          {submitError}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-medium">Full Name</label>
          <input
            {...register('name')}
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
          {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">Email Address</label>
          <input
            type="email"
            {...register('email')}
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
          {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">Contact Number</label>
        <input
          type="text"
          {...register('contact_number')}
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
        {errors.contact_number && <p className="text-sm text-destructive">{errors.contact_number.message}</p>}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-medium">Preferred Date</label>
          <input
            type="date"
            {...register('preferred_date')}
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
          {errors.preferred_date && <p className="text-sm text-destructive">{errors.preferred_date.message}</p>}
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">Preferred Time</label>
          <input
            type="time"
            {...register('preferred_time')}
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
          {errors.preferred_time && <p className="text-sm text-destructive">{errors.preferred_time.message}</p>}
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">Additional Notes (Optional)</label>
        <textarea
          {...register('notes')}
          rows={3}
          className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
        {errors.notes && <p className="text-sm text-destructive">{errors.notes.message}</p>}
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="w-full inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-8 disabled:opacity-50"
      >
        {isPending ? 'Validating Slot...' : 'Book Appointment'}
      </button>
    </form>
  )
}
