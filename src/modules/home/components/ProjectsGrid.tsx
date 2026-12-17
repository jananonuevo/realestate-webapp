import { useFeaturedProjects } from '@/modules/projects/hooks/useProjects'
import { ProjectCard } from '@/modules/projects/components/ProjectCard'
import { Link } from 'react-router-dom'
import { ScrollReveal } from '@/shared/ui/ScrollReveal'
import { ArrowRight } from 'lucide-react'

export const ProjectsGrid = () => {
  const { data: featuredProjects, isLoading, error } = useFeaturedProjects()

  const renderFeaturedProjects = () => {
    if (isLoading) {
      return (
        <div className="flex gap-6 overflow-hidden">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="min-w-[320px] md:min-w-[400px] h-[450px] bg-muted animate-pulse rounded-xl" />
          ))}
        </div>
      )
    }

    if (error) {
      return (
        <div className="p-8 text-center text-destructive bg-destructive/10">
          Failed to load featured projects.
        </div>
      )
    }

    if (!featuredProjects?.length) {
      return (
        <div className="p-12 text-center text-muted-foreground">
          No featured projects available right now.
        </div>
      )
    }

    return (
      <div className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory hide-scrollbar">
        {featuredProjects.map((project) => (
          <div key={project.id} className="min-w-[300px] md:min-w-[380px] snap-center">
            <ProjectCard project={project} />
          </div>
        ))}
      </div>
    )
  }

  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <ScrollReveal direction="up" className="mb-12 flex flex-col md:flex-row justify-between items-end gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-bold text-secondary mb-4">Featured Collections</h2>
            <p className="text-lg text-muted-foreground">Browse through our exclusive selection of properties that define modern luxury and comfort.</p>
          </div>
          <Link 
            to="/projects" 
            className="group flex items-center text-primary font-semibold hover:text-primary/70 transition-colors"
          >
            Explore all projects
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </ScrollReveal>

        {/* Horizontal Bento Grid Layout */}
        <ScrollReveal direction="left" delay={0.2}>
          {renderFeaturedProjects()}
        </ScrollReveal>
      </div>

      {/* Global styles for hide-scrollbar specifically for this row */}
      <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;  /* IE and Edge */
          scrollbar-width: none;  /* Firefox */
        }
      `}</style>
    </section>
  )
}
