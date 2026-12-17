// Public appointment form used inside the contact page booking dialog.
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { AppointmentSchema, type AppointmentFormValues } from '../types'
import { useBookAppointment } from '../hooks/useAppointments'
import { Button } from '@/shared/ui/button'
import { Card, CardContent } from '@/shared/ui/card'
import { Input } from '@/shared/ui/input'
import { Label } from '@/shared/ui/label'
import { Textarea } from '@/shared/ui/textarea'

export const AppointmentForm = () => {
  const [success, setSuccess] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const { mutateAsync: book, isPending } = useBookAppointment()

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<AppointmentFormValues>({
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
      <Card className="bg-primary/10 border-primary/20 text-center">
        <CardContent className="p-8 space-y-4">
          <h3 className="text-2xl font-bold text-primary">Booking Confirmed!</h3>
          <p className="text-muted-foreground">
            Your appointment request has been received. We will contact you to finalize the details.
          </p>
          <Button variant="link" onClick={() => setSuccess(false)}>
            Book another appointment
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardContent className="p-6 md:p-8">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {submitError && (
            <div className="p-4 bg-destructive/10 text-destructive rounded-md text-sm">
              {submitError}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="appointment-name">Full Name</Label>
              <Input id="appointment-name" {...register('name')} />
              {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="appointment-email">Email Address</Label>
              <Input id="appointment-email" type="email" {...register('email')} />
              {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="appointment-phone">Contact Number</Label>
            <Input id="appointment-phone" type="text" {...register('contact_number')} />
            {errors.contact_number && (
              <p className="text-sm text-destructive">{errors.contact_number.message}</p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="appointment-date">Preferred Date</Label>
              <Input id="appointment-date" type="date" {...register('preferred_date')} />
              {errors.preferred_date && (
                <p className="text-sm text-destructive">{errors.preferred_date.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="appointment-time">Preferred Time</Label>
              <Input id="appointment-time" type="time" {...register('preferred_time')} />
              {errors.preferred_time && (
                <p className="text-sm text-destructive">{errors.preferred_time.message}</p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="appointment-notes">Additional Notes (Optional)</Label>
            <Textarea id="appointment-notes" {...register('notes')} rows={3} />
            {errors.notes && <p className="text-sm text-destructive">{errors.notes.message}</p>}
          </div>

          <Button type="submit" size="lg" disabled={isPending} className="w-full">
            {isPending ? 'Validating Slot...' : 'Book Appointment'}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
