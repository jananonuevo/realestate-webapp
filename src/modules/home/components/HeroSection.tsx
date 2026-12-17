import { Link } from 'react-router-dom'
import { ScrollReveal } from '@/shared/ui/ScrollReveal'
import { InquiryForm } from '@/modules/inquiries/components/InquiryForm'
import { Button, buttonVariants } from '@/shared/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/shared/ui/dialog'
import { cn } from '@/shared/lib/utils'

export const HeroSection = () => {
  return (
    <section className="relative h-[85vh] w-full flex items-center justify-center overflow-hidden">
      {/* Background Video placeholder */}
      <div className="absolute inset-0 z-0 bg-black">
        <video autoPlay loop muted playsInline className="w-full h-full object-cover opacity-60">
          <source
            src="https://cdn.pixabay.com/video/2021/08/25/86265-593570624_large.mp4"
            type="video/mp4"
          />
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
            className={cn(
              buttonVariants({ size: 'lg' }),
              'w-full sm:w-auto px-8 py-6 text-base font-semibold rounded-none tracking-wide',
            )}
          >
            Explore Projects
          </Link>

          <Dialog>
            <DialogTrigger asChild>
              <Button
                size="lg"
                variant="secondary"
                className="w-full sm:w-auto px-8 py-6 text-base bg-white text-secondary font-semibold hover:bg-gray-100 rounded-none tracking-wide"
              >
                Get in Touch
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto p-0">
              <div className="bg-primary/5 p-6 md:p-8">
                <DialogHeader className="mb-6">
                  <DialogTitle className="text-2xl text-primary">Contact Us</DialogTitle>
                  <DialogDescription>
                    Fill out the form below and we'll connect you with an expert.
                  </DialogDescription>
                </DialogHeader>
                <InquiryForm />
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </ScrollReveal>
    </section>
  )
}
