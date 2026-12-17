import { useState } from 'react'
import { MapPin, Phone, Mail, Loader2 } from 'lucide-react'
import { InquiryForm } from '@/modules/inquiries/components/InquiryForm'
import { AppointmentForm } from '@/modules/appointments/components/AppointmentForm'
import { ScrollReveal } from '@/shared/ui/ScrollReveal'
import { Button } from '@/shared/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/ui/card'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/shared/ui/dialog'
import { Select } from '@/shared/ui/select'
import { useLocations } from '../hooks/useLocations'

export default function Contact() {
  const { data: locations, isLoading } = useLocations()
  const [selectedLocationId, setSelectedLocationId] = useState('')
  const selectedMap = locations?.find((location) => location.id === selectedLocationId) ?? locations?.[0]

  const renderLocationSelector = () => {
    if (isLoading) {
      return (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      )
    }

    if (!locations?.length) {
      return (
        <p className="text-sm text-muted-foreground text-center py-8">
          No office locations found.
        </p>
      )
    }

    return (
      <>
        <Select
          className="font-medium h-11"
          value={selectedMap?.id || ''}
          onChange={(e) => setSelectedLocationId(e.target.value)}
        >
          {locations.map((loc) => (
            <option key={loc.id} value={loc.id}>
              {loc.name}
            </option>
          ))}
        </Select>

        {selectedMap && (
          <div className="w-full aspect-video md:aspect-square lg:aspect-video rounded-lg overflow-hidden border shadow-sm">
            <iframe
              src={selectedMap.iframe_url}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        )}
      </>
    )
  }

  return (
    <div className="flex flex-col w-full bg-background overflow-hidden relative">
      <div className="bg-secondary text-secondary-foreground py-20 px-4 text-center">
        <ScrollReveal direction="down">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 text-white drop-shadow-lg tracking-tight">
            Let's Connect
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto">
            Whether you're looking to invest, buy your dream home, or just exploring the market, our doors are always open.
          </p>
        </ScrollReveal>
      </div>

      <div className="container mx-auto px-4 py-16 max-w-7xl space-y-24 relative z-10 w-full overflow-hidden">
        <ScrollReveal direction="up" className="space-y-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4 drop-shadow-sm">
              Schedule a Private Viewing
            </h2>
            <p className="text-lg text-muted-foreground w-full break-words">
              Select a convenient date on our calendar below. Red circles indicate fully booked days.
            </p>
            <Dialog>
              <DialogTrigger asChild>
                <Button size="lg" className="mt-6">
                  Book an Appointment
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto p-0">
                <DialogHeader className="border-b px-6 py-5">
                  <DialogTitle className="text-2xl text-primary">Schedule an Appointment</DialogTitle>
                  <DialogDescription className="pt-1">
                    Choose your preferred date and time after checking the calendar availability.
                  </DialogDescription>
                </DialogHeader>
                <div className="p-4 md:p-6">
                  <AppointmentForm />
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <div className="w-full relative overflow-x-auto max-w-[100vw] sm:overflow-visible pb-12">
            <iframe
              className="w-full"
              src="https://calendar.google.com/calendar/embed?src=7347688463ec7434449c6ea012c8e95a30357e4aaef3c3945b3a272f6fcaa262%40group.calendar.google.com&ctz=Asia%2FManila"
              style={{ border: 0 }}
              width="800"
              height="600"
              frameBorder="0"
              scrolling="no"
            />
          </div>
        </ScrollReveal>

        <hr className="border-border w-full" />

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <ScrollReveal direction="left" className="space-y-8 w-full max-w-full overflow-hidden">
            <div>
              <h2 className="text-3xl font-bold text-secondary mb-4 drop-shadow-sm">Our Offices</h2>
              <p className="text-muted-foreground mb-6 w-full break-words">
                Drop by our headquarters for a personalized consultation.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-4 text-muted-foreground">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Phone</p>
                    <p>+63 917 123 4567</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-muted-foreground">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground break-all">Email</p>
                    <p className="break-all">inquiries@k2realestate.com</p>
                  </div>
                </div>
              </div>

              <Card className="bg-muted/30">
                <CardContent className="p-6 space-y-6">
                  <div className="flex items-center gap-2">
                    <MapPin className="text-primary" />
                    <h3 className="font-bold text-lg">Select Location</h3>
                  </div>

                  {renderLocationSelector()}
                </CardContent>
              </Card>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" className="relative z-10 w-full overflow-hidden max-w-[100vw]">
            <Card className="shadow-xl">
              <CardHeader>
                <CardTitle className="text-2xl text-secondary">Send an Inquiry</CardTitle>
                <CardDescription className="text-base">
                  Not ready to book? Send us a message and we'll get back to you shortly.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <InquiryForm />
              </CardContent>
            </Card>
          </ScrollReveal>
        </div>
      </div>
    </div>
  )
}
