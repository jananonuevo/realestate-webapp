import { useState } from 'react'
import { DayPicker } from 'react-day-picker'
import 'react-day-picker/dist/style.css'
import { useBookedDates } from '../hooks/useAppointments'
import { AppointmentForm } from './AppointmentForm'
import { Card, CardContent } from '@/shared/ui/card'

export const AppointmentCalendar = () => {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined)
  const { data: bookedDates, isLoading } = useBookedDates()

  return (
    <Card className="rounded-2xl">
      <CardContent className="flex flex-col md:flex-row gap-8 p-6 lg:p-10">
        <div className="flex-1 md:pr-8 md:border-r border-border">
          <h3 className="text-2xl font-bold mb-2">Book a Tour</h3>
          <p className="text-muted-foreground mb-6">
            Select a date from the calendar to schedule a showroom viewing.
          </p>

          {isLoading ? (
            <div className="w-full max-w-[300px] h-[300px] bg-muted animate-pulse rounded-xl mx-auto" />
          ) : (
            <div className="flex justify-center bg-muted/20 rounded-xl p-4 border border-input">
              <DayPicker
                mode="single"
                selected={selectedDate}
                onSelect={setSelectedDate}
                disabled={[{ before: new Date() }]}
                modifiers={{ booked: bookedDates || [] }}
                modifiersStyles={{
                  booked: {
                    fontWeight: 'bold',
                    color: 'hsl(var(--destructive))',
                    border: '2px solid hsl(var(--destructive))',
                  },
                }}
                styles={{
                  day: { margin: '0.2rem' },
                }}
              />
            </div>
          )}
          <div className="mt-6 flex items-center justify-center gap-6 text-sm text-muted-foreground font-medium">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full border-2 border-destructive bg-destructive/10" />
              Fully Booked
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-primary ring-2 ring-primary/30" />
              Selected
            </div>
          </div>
        </div>

        <div className="flex-1">
          {selectedDate ? (
            <div className="animate-in fade-in slide-in-from-right-4 duration-500">
              <h4 className="text-xl font-bold mb-6 pb-2 border-b">
                Availability for {selectedDate.toDateString()}
              </h4>
              <AppointmentForm />
            </div>
          ) : (
            <div className="h-full min-h-[300px] flex flex-col items-center justify-center text-center p-8 bg-muted/10 rounded-xl border-2 border-dashed">
              <div className="w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-8 text-secondary"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <p className="text-muted-foreground text-lg">
                Please select a date on the calendar to see available slots and complete your booking.
              </p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
