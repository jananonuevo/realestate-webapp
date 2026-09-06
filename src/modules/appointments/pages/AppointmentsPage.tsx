// Admin appointments page for reviewing requests, confirming bookings, and undoing confirmations.
import { useState, useMemo } from 'react'
import { DayPicker } from 'react-day-picker'
import 'react-day-picker/dist/style.css'
import { useAdminAppointments, useUpdateAppointmentStatus } from '../hooks/useAppointments'
import { format } from 'date-fns'
import { Check, Clock, User, Mail, Phone, Calendar as CalendarIcon, FileText } from 'lucide-react'
import { checkHasAppointmentStatus } from '../utils/calendar-helpers'
import { toast } from 'react-hot-toast'
import { useQueryClient } from '@tanstack/react-query'

export default function AppointmentsPage() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())
  const { data: appointments, isLoading } = useAdminAppointments()
  const { mutate: updateStatus, isPending } = useUpdateAppointmentStatus()
  const queryClient = useQueryClient()

  const formattedSelectedDate = selectedDate ? format(selectedDate, 'yyyy-MM-dd') : ''

  const filteredAppointments = useMemo(() => {
    return appointments?.filter(
      (app) => app.preferred_date === formattedSelectedDate
    ) || []
  }, [appointments, formattedSelectedDate])

  const handleConfirm = (id: string, status: 'Confirmed' | 'Pending') => {
    updateStatus(
      { id, status },
      {
        onSuccess: () => {
          toast.success(status === 'Confirmed' ? 'Appointment confirmed successfully' : 'Appointment confirmation undone')
          queryClient.invalidateQueries({ queryKey: ['admin-appointments'] })
        },
        onError: (error: unknown) => {
          const message = error instanceof Error ? error.message : status === 'Confirmed' ? 'Failed to confirm appointment' : 'Failed to undo appointment confirmation'
          toast.error(message)
        }
      }
    )
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-primary">Appointments Management</h1>
        <p className="text-muted-foreground text-lg">View and approve appointment requests from the public.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Calendar Card */}
        <div className="lg:col-span-4 border bg-card rounded-2xl shadow-sm p-6">
          <div className="flex items-center gap-2 mb-6">
            <CalendarIcon className="w-5 h-5 text-primary" />
            <h2 className="text-xl font-bold">Select Date</h2>
          </div>

          <div className="flex justify-center bg-muted/20 rounded-xl p-4 border border-input">
            <DayPicker
              mode="single"
              selected={selectedDate}
              onSelect={setSelectedDate}
              className="rdp-custom"
              modifiers={{
                hasPending: (date) => checkHasAppointmentStatus(date, appointments, 'Pending'),
                hasConfirmed: (date) => checkHasAppointmentStatus(date, appointments, 'Confirmed')
              }}
              modifiersClassNames={{
                hasPending: 'after:content-["•"] after:text-amber-500 after:block after:text-center after:-mt-2',
                hasConfirmed: 'after:content-["•"] after:text-green-500 after:block after:text-center after:-mt-2'
              }}
            />
          </div>

          <div className="mt-6 space-y-3 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-primary"></div>
              Selected Date
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-amber-500"></div>
              Has Pending
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              Has Confirmed
            </div>
            <p className="italic">Click a date to view all appointments scheduled for that day.</p>
          </div>
        </div>

        {/* Appointments List */}
        <div className="lg:col-span-8 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              Appointments for {selectedDate ? format(selectedDate, 'MMMM d, yyyy') : 'No Date Selected'}
              <span className="ml-2 px-3 py-1 bg-primary/10 text-primary text-sm rounded-full">
                {filteredAppointments.length} Total
              </span>
            </h2>
          </div>

          {isLoading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-32 bg-muted animate-pulse rounded-xl" />
              ))}
            </div>
          ) : filteredAppointments.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 bg-muted/5 rounded-2xl border-2 border-dashed">
              <Clock className="w-12 h-12 text-muted-foreground mb-4 opacity-20" />
              <p className="text-muted-foreground text-lg font-medium">No appointments found for this date.</p>
            </div>
          ) : (
            <div className="grid gap-4">
              {filteredAppointments.map((app) => (
                <div
                  key={app.id}
                  className="bg-card border rounded-xl p-6 shadow-sm hover:shadow-md transition-all group relative overflow-hidden"
                >
                  {/* Status Ribbon */}
                  <div className={`absolute top-0 right-0 px-4 py-1 text-xs font-bold uppercase tracking-widest ${app.status === 'Confirmed'
                    ? 'bg-green-500 text-white'
                    : 'bg-amber-500 text-white'
                    }`}>
                    {app.status}
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <div className="p-2 bg-primary/10 rounded-lg shrink-0">
                          <User className="w-4 h-4 text-primary" />
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Customer Name</p>
                          <p className="text-lg font-bold">{app.name}</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="flex items-start gap-3">
                          <div className="p-2 bg-primary/10 rounded-lg shrink-0">
                            <Mail className="w-4 h-4 text-primary" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Email</p>
                            <p className="text-sm font-medium truncate">{app.email}</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="p-2 bg-primary/10 rounded-lg shrink-0">
                            <Phone className="w-4 h-4 text-primary" />
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Contact</p>
                            <p className="text-sm font-medium">{app.contact_number}</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4 border-l md:pl-6">
                      <div className="flex items-start gap-3">
                        <div className="p-2 bg-primary/10 rounded-lg shrink-0">
                          <Clock className="w-4 h-4 text-primary" />
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Preferred Time</p>
                          <p className="text-lg font-bold text-primary">{app.preferred_time}</p>
                        </div>
                      </div>

                      {app.notes && (
                        <div className="flex items-start gap-3">
                          <div className="p-2 bg-primary/10 rounded-lg shrink-0">
                            <FileText className="w-4 h-4 text-primary" />
                          </div>
                          <div className="max-h-20 overflow-y-auto pr-2">
                            <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Notes</p>
                            <p className="text-sm italic text-muted-foreground">{app.notes}</p>
                          </div>
                        </div>
                      )}

                      {app.status !== 'Confirmed' && (
                        <button
                          onClick={() => handleConfirm(app.id, 'Confirmed')}
                          disabled={isPending}
                          className="mt-2 w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground font-bold py-2 px-4 rounded-lg hover:bg-primary/90 transition-all disabled:opacity-50"
                        >
                          <Check className="w-4 h-4" />
                          Confirm Appointment
                        </button>
                      )}
                      {app.status == 'Confirmed' && (
                        <button
                          onClick={() => handleConfirm(app.id, 'Pending')}
                          disabled={isPending}
                          className="mt-2 w-full flex items-center justify-center gap-2 bg-yellow-600 text-primary-foreground font-bold py-2 px-4 rounded-lg hover:bg-primary/90 transition-all disabled:opacity-50"
                        >
                          Undo Confirmation
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
