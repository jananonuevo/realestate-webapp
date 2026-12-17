// Admin appointments page for reviewing requests, confirming bookings, and undoing confirmations.
import { useState, useMemo } from 'react'
import { DayPicker } from 'react-day-picker'
import 'react-day-picker/dist/style.css'
import { format } from 'date-fns'
import { Check, Clock, User, Mail, Phone, Calendar as CalendarIcon, FileText } from 'lucide-react'
import { useAdminAppointments, useUpdateAppointmentStatus } from '../hooks/useAppointments'
import { checkHasAppointmentStatus } from '../utils/calendar-helpers'
import { Badge } from '@/shared/ui/badge'
import { Button } from '@/shared/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card'

export default function AppointmentsPage() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())
  const { data: appointments, isLoading } = useAdminAppointments()
  const { mutate: updateStatus, isPending } = useUpdateAppointmentStatus()

  const formattedSelectedDate = selectedDate ? format(selectedDate, 'yyyy-MM-dd') : ''

  const filteredAppointments = useMemo(() => {
    return (
      appointments?.filter((app) => app.preferred_date === formattedSelectedDate) || []
    )
  }, [appointments, formattedSelectedDate])

  const handleConfirm = (id: string, status: 'Confirmed' | 'Pending') => {
    updateStatus({ id, status })
  }

  const renderAppointmentsList = () => {
    if (isLoading) {
      return (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-32 bg-muted animate-pulse rounded-xl" />
          ))}
        </div>
      )
    }

    if (filteredAppointments.length === 0) {
      return (
        <Card className="bg-muted/5 border-2 border-dashed rounded-2xl">
          <CardContent className="flex flex-col items-center justify-center py-20">
            <Clock className="w-12 h-12 text-muted-foreground mb-4 opacity-20" />
            <p className="text-muted-foreground text-lg font-medium">
              No appointments found for this date.
            </p>
          </CardContent>
        </Card>
      )
    }

    return (
      <div className="grid gap-4">
        {filteredAppointments.map((app) => (
          <Card
            key={app.id}
            className="hover:shadow-md transition-all group relative overflow-hidden"
          >
            <Badge
              className={`absolute top-0 right-0 rounded-none rounded-bl-lg px-4 py-1 text-xs uppercase tracking-widest ${
                app.status === 'Confirmed'
                  ? 'bg-green-500 text-white hover:bg-green-500'
                  : 'bg-amber-500 text-white hover:bg-amber-500'
              }`}
            >
              {app.status}
            </Badge>

            <CardContent className="p-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg shrink-0">
                      <User className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">
                        Customer Name
                      </p>
                      <p className="text-lg font-bold">{app.name}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-primary/10 rounded-lg shrink-0">
                        <Mail className="w-4 h-4 text-primary" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">
                          Email
                        </p>
                        <p className="text-sm font-medium truncate">{app.email}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-primary/10 rounded-lg shrink-0">
                        <Phone className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">
                          Contact
                        </p>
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
                      <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">
                        Preferred Time
                      </p>
                      <p className="text-lg font-bold text-primary">{app.preferred_time}</p>
                    </div>
                  </div>

                  {app.notes && (
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-primary/10 rounded-lg shrink-0">
                        <FileText className="w-4 h-4 text-primary" />
                      </div>
                      <div className="max-h-20 overflow-y-auto pr-2">
                        <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">
                          Notes
                        </p>
                        <p className="text-sm italic text-muted-foreground">{app.notes}</p>
                      </div>
                    </div>
                  )}

                  {app.status !== 'Confirmed' ? (
                    <Button
                      onClick={() => handleConfirm(app.id, 'Confirmed')}
                      disabled={isPending}
                      className="mt-2 w-full font-bold"
                    >
                      <Check className="w-4 h-4" />
                      Confirm Appointment
                    </Button>
                  ) : (
                    <Button
                      onClick={() => handleConfirm(app.id, 'Pending')}
                      disabled={isPending}
                      className="mt-2 w-full bg-yellow-600 hover:bg-yellow-700 font-bold"
                    >
                      Undo Confirmation
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-primary">
          Appointments Management
        </h1>
        <p className="text-muted-foreground text-lg">
          View and approve appointment requests from the public.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Calendar Card */}
        <Card className="lg:col-span-4 rounded-2xl">
          <CardHeader>
            <CardTitle className="text-xl flex items-center gap-2">
              <CalendarIcon className="w-5 h-5 text-primary" />
              Select Date
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-6">
            <div className="flex justify-center bg-muted/20 rounded-xl p-4 border border-input">
              <DayPicker
                mode="single"
                selected={selectedDate}
                onSelect={setSelectedDate}
                className="rdp-custom"
                modifiers={{
                  hasPending: (date) => checkHasAppointmentStatus(date, appointments, 'Pending'),
                  hasConfirmed: (date) => checkHasAppointmentStatus(date, appointments, 'Confirmed'),
                }}
                modifiersClassNames={{
                  hasPending:
                    'after:content-["•"] after:text-amber-500 after:block after:text-center after:-mt-2',
                  hasConfirmed:
                    'after:content-["•"] after:text-green-500 after:block after:text-center after:-mt-2',
                }}
              />
            </div>

            <div className="space-y-3 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-primary" />
                Selected Date
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-amber-500" />
                Has Pending
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-green-500" />
                Has Confirmed
              </div>
              <p className="italic">
                Click a date to view all appointments scheduled for that day.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Appointments List */}
        <div className="lg:col-span-8 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              Appointments for{' '}
              {selectedDate ? format(selectedDate, 'MMMM d, yyyy') : 'No Date Selected'}
              <Badge className="ml-2 bg-primary/10 text-primary hover:bg-primary/10 text-sm px-3 py-1">
                {filteredAppointments.length} Total
              </Badge>
            </h2>
          </div>

          {renderAppointmentsList()}
        </div>
      </div>
    </div>
  )
}
