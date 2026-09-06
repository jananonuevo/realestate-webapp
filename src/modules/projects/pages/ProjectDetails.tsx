import { useParams, Link } from 'react-router-dom'
import { useProject } from '@/modules/projects/hooks/useProjects'
import { MapPin, Tag, ChevronLeft, MessageSquare } from 'lucide-react'
import { InquiryForm } from '@/modules/inquiries/components/InquiryForm'
import { ProjectCarousel } from '@/modules/projects/components/ProjectCarousel'
import * as Dialog from '@radix-ui/react-dialog'
import { useState } from 'react'
import { X } from 'lucide-react'

export default function ProjectDetails() {
  const { id } = useParams<{ id: string }>()
  const { data: project, isLoading, error } = useProject(id!)
  const [isInquiryModalOpen, setIsInquiryModalOpen] = useState(false)

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
        <p className="mt-4 text-muted-foreground">Loading project details...</p>
      </div>
    )
  }

  if (error || !project) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-destructive">Project not found</h2>
        <Link to="/projects" className="text-primary hover:underline mt-4 inline-block">Back to Projects</Link>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-7xl">
      <Link to="/projects" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary mb-8 transition-colors">
        <ChevronLeft className="w-4 h-4 mr-1" />
        Back to all projects
      </Link>

      <div className="grid lg:grid-cols-2 gap-12 items-start">
        <div className="space-y-6">
          <ProjectCarousel images={project.image_urls && project.image_urls.length > 0 ? project.image_urls : project.image_url ? [project.image_url] : []} />

          <div className="bg-card p-8 rounded-2xl border shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full uppercase tracking-wider">
                {project.type}
              </span>
              <div className="flex items-center text-primary font-bold text-2xl">
                <Tag className="w-6 h-6 mr-2" />
                {project.price ? `₱${project.price.toLocaleString()}` : 'Price upon request'}
              </div>
            </div>
            
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">{project.name}</h1>
            
            <div className="flex items-center text-muted-foreground">
              <MapPin className="w-5 h-5 mr-2" />
              <span className="text-lg">{project.location ?? 'Location not specified'}</span>
            </div>

            <hr className="border-border" />
            
            <div>
              <h3 className="text-lg font-bold mb-3">Description</h3>
              <p className="text-muted-foreground leading-relaxed">
                {project.description ?? 'No detailed description available for this property.'}
              </p>
            </div>
          </div>
        </div>

        <div className="lg:sticky lg:top-24 space-y-8">
          <div className="bg-primary text-primary-foreground p-8 rounded-2xl shadow-xl">
            <h2 className="text-2xl font-bold mb-2">Interested in this property?</h2>
            <p className="text-primary-foreground/80 mb-6">Our experts are ready to assist you with any questions or help you start the acquisition process.</p>
            
            <Dialog.Root open={isInquiryModalOpen} onOpenChange={setIsInquiryModalOpen}>
              <Dialog.Trigger asChild>
                <button className="w-full h-12 bg-white text-primary font-bold rounded-xl hover:bg-white/90 transition-all flex items-center justify-center gap-2 shadow-lg">
                  <MessageSquare size={20} />
                  Inquire Now
                </button>
              </Dialog.Trigger>
              <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 z-[100] bg-background/80 backdrop-blur-sm animate-in fade-in duration-200" />
                <Dialog.Content className="fixed left-[50%] top-[50%] z-[101] w-full max-w-lg translate-x-[-50%] translate-y-[-50%] rounded-2xl border bg-card p-0 shadow-2xl animate-in fade-in zoom-in duration-200 overflow-hidden">
                  <div className="flex items-center justify-between p-6 border-b">
                    <Dialog.Title className="text-xl font-bold">Project Inquiry</Dialog.Title>
                    <Dialog.Close asChild>
                      <button className="p-2 hover:bg-muted rounded-full transition-colors">
                        <X size={20} />
                      </button>
                    </Dialog.Close>
                  </div>
                  <div className="p-6 max-h-[80vh] overflow-y-auto">
                    <InquiryForm />
                  </div>
                </Dialog.Content>
              </Dialog.Portal>
            </Dialog.Root>
          </div>
        </div>
      </div>
    </div>
  )
}
