import { ScrollReveal } from '@/shared/ui/ScrollReveal'
import { Link } from 'react-router-dom'
import * as Dialog from '@radix-ui/react-dialog'
import { InquiryForm } from '@/modules/inquiries/components/InquiryForm'

export const HeroSection = () => {
  return (
    <section className="relative h-[85vh] w-full flex items-center justify-center overflow-hidden">
      {/* Background Video placeholder */}
      <div className="absolute inset-0 z-0 bg-black">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-60"
        >
          <source src="https://cdn.pixabay.com/video/2021/08/25/86265-593570624_large.mp4" type="video/mp4" />
        </video>
      </div>

      <ScrollReveal className="relative z-10 text-center px-4 max-w-4xl" direction="up">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-lg leading-tight tracking-tight">
          Find Your Dream Space
        </h1>
        <p className="text-xl md:text-2xl text-white/90 mb-10 drop-shadow-md">
          Premium properties tailored exclusively for your lifestyle.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/projects"
            className="w-full sm:w-auto px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-none hover:bg-primary/90 transition-colors tracking-wide"
          >
            Explore Projects
          </Link>

          <Dialog.Root>♦
            <Dialog.Trigger asChild>
              <button className="w-full sm:w-auto px-8 py-4 bg-white text-secondary font-semibold hover:bg-gray-100 transition-colors tracking-wide rounded-none">
                Get in Touch
              </button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 bg-black/60 z-50 backdrop-blur-sm" />
              <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl z-50 max-h-[90vh] overflow-y-auto outline-none p-4 md:p-0">
                <div className="bg-background rounded-xl overflow-hidden relative shadow-2xl">
                  <div className="bg-primary/5 p-4 md:p-8">
                    <Dialog.Title className="text-2xl font-bold text-primary mb-2">Contact Us</Dialog.Title>
                    <Dialog.Description className="text-muted-foreground mb-6">
                      Fill out the form below and we'll connect you with an expert.
                    </Dialog.Description>
                    <InquiryForm />
                  </div>
                  <Dialog.Close asChild>
                    <button className="absolute top-4 right-4 p-2 text-muted-foreground hover:text-foreground bg-background rounded-full shadow-sm" aria-label="Close">
                      X
                    </button>
                  </Dialog.Close>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>

        </div>
      </ScrollReveal>
    </section>
  )
}
