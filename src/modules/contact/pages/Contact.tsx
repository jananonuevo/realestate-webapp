import { useState } from 'react'
import { InquiryForm } from '@/modules/inquiries/components/InquiryForm'
import { AppointmentForm } from '@/modules/appointments/components/AppointmentForm'
import { ScrollReveal } from '@/shared/ui/ScrollReveal'
import { MapPin, Phone, Mail, Loader2 } from 'lucide-react'
import { useLocations } from '../hooks/useLocations'
import * as Dialog from '@radix-ui/react-dialog'

export default function Contact() {
  const { data: locations, isLoading } = useLocations()
  const [selectedLocationId, setSelectedLocationId] = useState('')
  const selectedMap = locations?.find((location) => location.id === selectedLocationId) ?? locations?.[0]

  return (
    <div className="flex flex-col w-full bg-background overflow-hidden relative">
      <div className="bg-secondary text-secondary-foreground py-20 px-4 text-center">
        <ScrollReveal direction="down">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 text-white drop-shadow-lg tracking-tight">Let's Connect</h1>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto">
            Whether you're looking to invest, buy your dream home, or just exploring the market, our doors are always open.
          </p>
        </ScrollReveal>
      </div>

      <div className="container mx-auto px-4 py-16 max-w-7xl space-y-24 relative z-10 w-full overflow-hidden">

        <ScrollReveal direction="up" className="space-y-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4 drop-shadow-sm">Schedule a Private Viewing</h2>
            <p className="text-lg text-muted-foreground w-full break-words">Select a convenient date on our calendar below. Red circles indicate fully booked days.</p>
            <Dialog.Root>
              <Dialog.Trigger asChild>
                <button className="mt-6 inline-flex h-11 items-center justify-center rounded-md bg-primary px-8 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  Book an Appointment
                </button>
              </Dialog.Trigger>
              <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm" />
                <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-full max-w-3xl -translate-x-1/2 -translate-y-1/2 p-4 outline-none">
                  <div className="max-h-[90vh] overflow-y-auto rounded-xl border bg-background shadow-2xl">
                    <div className="border-b px-6 py-5">
                      <Dialog.Title className="text-2xl font-bold text-primary">Schedule an Appointment</Dialog.Title>
                      <Dialog.Description className="mt-2 text-sm text-muted-foreground">
                        Choose your preferred date and time after checking the calendar availability.
                      </Dialog.Description>
                    </div>
                    <div className="p-4 md:p-6">
                      <AppointmentForm />
                    </div>
                    <Dialog.Close asChild>
                      <button
                        className="absolute right-6 top-6 rounded-full bg-background px-3 py-1 text-sm font-medium text-muted-foreground shadow-sm transition-colors hover:text-foreground"
                        aria-label="Close appointment form"
                      >
                        Close
                      </button>
                    </Dialog.Close>
                  </div>
                </Dialog.Content>
              </Dialog.Portal>
            </Dialog.Root>
          </div>
          <div className="w-full relative overflow-x-auto max-w-[100vw] sm:overflow-visible pb-12">
            <iframe
              className='w-full'
              src="https://calendar.google.com/calendar/embed?src=7347688463ec7434449c6ea012c8e95a30357e4aaef3c3945b3a272f6fcaa262%40group.calendar.google.com&ctz=Asia%2FManila"
              style={{ border: 0 }}
              width="800"
              height="600"
              frameBorder="0"
              scrolling="no"></iframe>
          </div>
        </ScrollReveal>

        <hr className="border-border w-full" />

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <ScrollReveal direction="left" className="space-y-8 w-full max-w-full overflow-hidden">
            <div>
              <h2 className="text-3xl font-bold text-secondary mb-4 drop-shadow-sm">Our Offices</h2>
              <p className="text-muted-foreground mb-6 w-full break-words">Drop by our headquarters for a personalized consultation.</p>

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

              <div className="bg-muted/30 p-6 rounded-xl border w-full max-w-full overflow-hidden">
                <div className="flex items-center gap-2 mb-4">
                  <MapPin className="text-primary" />
                  <h3 className="font-bold text-lg">Select Location</h3>
                </div>

                {isLoading ? (
                  <div className="flex items-center justify-center py-12">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                  </div>
                ) : !locations?.length ? (
                  <p className="text-sm text-muted-foreground text-center py-8">No office locations found.</p>
                ) : (
                  <>
                    <select
                      className="w-full p-3 rounded-md border bg-background font-medium focus:ring-2 focus:ring-primary outline-none transition-shadow mb-6"
                      value={selectedMap?.id || ''}
                      onChange={(e) => setSelectedLocationId(e.target.value)}
                    >
                      {locations.map(loc => (
                        <option key={loc.id} value={loc.id}>{loc.name}</option>
                      ))}
                    </select>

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
                )}
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" className="bg-card p-6 md:p-8 rounded-2xl shadow-xl border relative z-10 w-full overflow-hidden max-w-[100vw]">
            <h2 className="text-2xl font-bold text-secondary mb-2 drop-shadow-sm">Send an Inquiry</h2>
            <p className="text-muted-foreground mb-8 w-full break-words">Not ready to book? Send us a message and we'll get back to you shortly.</p>
            <div className="w-full overflow-hidden">
              <InquiryForm />
            </div>
          </ScrollReveal>
        </div>

      </div>
    </div>
  )
}
