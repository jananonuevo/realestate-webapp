import { ScrollReveal } from '@/shared/ui/ScrollReveal'

export const DeveloperSection = () => {
  return (
    <section className="py-20 bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 max-w-5xl">
        <ScrollReveal direction="up">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white leading-tight">
                Partnered with Excellence
              </h2>
              <div className="w-20 h-1 bg-primary mb-8" />
              <p className="text-lg text-white/80 leading-relaxed max-w-lg mb-6">
                Our portfolio exclusively features prominent developers like <strong>Ayalaland</strong>. We believe in offering environments that don't just act as homes, but foundational pillars to an ever-growing, sustainable community.
              </p>
              <p className="text-lg text-white/80 leading-relaxed max-w-lg">
                With a track record spanning decades, trust that every estate is curated with absolute precision and unbending standards.
              </p>
            </div>
            <div className="relative aspect-square md:aspect-auto md:h-full min-h-[300px]">
              <img 
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop" 
                alt="Corporate Architecture" 
                className="w-full h-full object-cover shadow-xl opacity-90 brightness-75"
              />
              <div className="absolute inset-0 border-2 border-primary/50 translate-x-4 translate-y-4 -z-10" />
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
