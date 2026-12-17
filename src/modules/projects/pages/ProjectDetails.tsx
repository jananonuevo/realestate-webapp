import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { MapPin, Tag, ChevronLeft, MessageSquare } from 'lucide-react'
import { useProject } from '@/modules/projects/hooks/useProjects'
import { InquiryForm } from '@/modules/inquiries/components/InquiryForm'
import { ProjectCarousel } from '@/modules/projects/components/ProjectCarousel'
import { Badge } from '@/shared/ui/badge'
import { Button } from '@/shared/ui/button'
import { Card, CardContent } from '@/shared/ui/card'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/shared/ui/dialog'

export default function ProjectDetails() {
  const { id } = useParams<{ id: string }>()
  const { data: project, isLoading, error } = useProject(id!)
  const [isInquiryModalOpen, setIsInquiryModalOpen] = useState(false)

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto" />
        <p className="mt-4 text-muted-foreground">Loading project details...</p>
      </div>
    )
  }

  if (error || !project) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-destructive">Project not found</h2>
        <Link to="/projects" className="text-primary hover:underline mt-4 inline-block">
          Back to Projects
        </Link>
      </div>
    )
  }

  const getProjectImages = () => {
    if (project.image_urls && project.image_urls.length > 0) {
      return project.image_urls
    }
    if (project.image_url) {
      return [project.image_url]
    }
    return []
  }

  const images = getProjectImages()

  return (
    <div className="container mx-auto px-4 py-12 max-w-7xl">
      <Link
        to="/projects"
        className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary mb-8 transition-colors"
      >
        <ChevronLeft className="w-4 h-4 mr-1" />
        Back to all projects
      </Link>

      <div className="grid lg:grid-cols-2 gap-12 items-start">
        <div className="space-y-6">
          <ProjectCarousel images={images} />

          <Card>
            <CardContent className="p-8 space-y-4">
              <div className="flex items-center justify-between">
                <Badge className="bg-primary/10 text-primary hover:bg-primary/10 uppercase tracking-wider">
                  {project.type}
                </Badge>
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
            </CardContent>
          </Card>
        </div>

        <div className="lg:sticky lg:top-24 space-y-8">
          <Card className="bg-primary text-primary-foreground shadow-xl border-primary">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-2">Interested in this property?</h2>
              <p className="text-primary-foreground/80 mb-6">
                Our experts are ready to assist you with any questions or help you start the acquisition process.
              </p>

              <Dialog open={isInquiryModalOpen} onOpenChange={setIsInquiryModalOpen}>
                <DialogTrigger asChild>
                  <Button
                    size="lg"
                    variant="secondary"
                    className="w-full h-12 bg-white text-primary hover:bg-white/90 font-bold rounded-xl shadow-lg"
                  >
                    <MessageSquare size={20} />
                    Inquire Now
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-lg p-0 overflow-hidden">
                  <DialogHeader className="p-6 border-b">
                    <DialogTitle>Project Inquiry</DialogTitle>
                  </DialogHeader>
                  <div className="p-6 max-h-[80vh] overflow-y-auto">
                    <InquiryForm />
                  </div>
                </DialogContent>
              </Dialog>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
