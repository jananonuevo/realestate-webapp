import { ScrollReveal } from '@/shared/ui/ScrollReveal'

export const AboutMeSection = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 max-w-6xl">
        <ScrollReveal direction="up">
          <div className="flex flex-col md:flex-row gap-12 items-center lg:items-start">
            <div className="w-full md:w-1/3 flex-shrink-0">
              <div className="relative mx-auto max-w-sm">
                <img 
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1974&auto=format&fit=crop" 
                  alt="Real Estate Agent" 
                  className="w-full aspect-[3/4] object-cover rounded-none shadow-xl border-4 border-white"
                />
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary -z-10" />
                <div className="absolute -top-6 -left-6 w-32 h-32 bg-secondary/10 -z-10" />
              </div>
            </div>
            
            <div className="w-full md:w-2/3 lg:pl-10 flex flex-col justify-center">
              <h2 className="text-4xl md:text-5xl font-bold text-secondary mb-4">Meet Kuya Kenneth</h2>
              <h3 className="text-xl text-primary font-medium tracking-wide mb-6">Senior Real Estate Consultant</h3>
              
              <div className="space-y-4 text-muted-foreground leading-relaxed text-lg text-justify">
                <p>
                  Specializing in premium residential and commercial spaces, I empower families and investors to discover properties that perfectly align with their vision and legacy. With over a decade of hands-on market experience under the umbrella of top-tier developers, my approach is founded entirely on transparency, due diligence, and absolute dedication to your prosperity.
                </p>
                <p>
                  Whether it's your first investment property or a legacy home, my job is to navigate the overwhelming market data and present you with options that make sense—both financially and emotionally. Your perfect space is already out there; let's secure it together.
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
