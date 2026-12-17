import { useState } from 'react'
import { Link } from 'react-router-dom'
import { MapPin, Tag, Edit, Trash2 } from 'lucide-react'
import type { Project } from '../types'
import { useAuth } from '@/modules/auth/hooks/useAuth'
import { useDeleteProject } from '../hooks/useProjects'
import { ProjectForm } from './ProjectForm'
import { ConfirmationDialog } from '@/shared/ui/ConfirmationDialog'
import { Badge } from '@/shared/ui/badge'
import { Button } from '@/shared/ui/button'
import { Card, CardContent } from '@/shared/ui/card'

export const ProjectCard = ({ project }: { project: Project }) => {
  const { user } = useAuth()
  const deleteMutation = useDeleteProject()
  const [isEditing, setIsEditing] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

  const handleDelete = async () => {
    await deleteMutation.mutateAsync(project.id)
  }

  const handleEdit = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsEditing(true)
  }

  const handleDeleteClick = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setShowDeleteConfirm(true)
  }

  return (
    <>
      <Link to={`/projects/${project.id}`} className="group block h-full">
        <Card className="relative flex flex-col h-full overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
          <div className="aspect-video w-full overflow-hidden bg-muted relative">
            {project.image_url ? (
              <img
                src={project.image_url}
                alt={project.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                No Image
              </div>
            )}

            <Badge className="absolute top-2 right-2 text-[10px] font-bold uppercase tracking-wider shadow">
              {project.type}
            </Badge>

            {user && (
              <div className="absolute top-2 left-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button
                  size="icon"
                  variant="secondary"
                  onClick={handleEdit}
                  className="h-8 w-8 rounded-full bg-background/90 text-foreground hover:text-primary shadow-lg"
                  title="Edit Project"
                >
                  <Edit size={14} />
                </Button>
                <Button
                  size="icon"
                  variant="secondary"
                  onClick={handleDeleteClick}
                  className="h-8 w-8 rounded-full bg-background/90 text-foreground hover:text-destructive shadow-lg"
                  title="Delete Project"
                >
                  <Trash2 size={14} />
                </Button>
              </div>
            )}
          </div>

          <CardContent className="p-5 flex-1 flex flex-col">
            <h3 className="font-bold text-lg line-clamp-1 leading-tight mb-2 group-hover:text-primary transition-colors">
              {project.name}
            </h3>
            <div className="flex items-center text-xs text-muted-foreground mb-3">
              <MapPin className="w-3 h-3 mr-1 flex-shrink-0" />
              <span className="line-clamp-1">{project.location ?? 'Location not specified'}</span>
            </div>
            <p className="text-sm text-muted-foreground line-clamp-2 mb-4 h-10 italic">
              {project.description ?? 'No description available for this project.'}
            </p>
            <div className="flex items-center justify-between pt-4 border-t mt-auto">
              <div className="flex items-center text-primary font-bold">
                <Tag className="w-3.5 h-3.5 mr-1.5" />
                {project.price ? `₱${project.price.toLocaleString()}` : 'Price upon request'}
              </div>
            </div>
          </CardContent>
        </Card>
      </Link>

      <ConfirmationDialog
        isOpen={showDeleteConfirm}
        onClose={() => setShowDeleteConfirm(false)}
        onConfirm={handleDelete}
        title="Delete Project"
        description={`Are you sure you want to delete "${project.name}"? This action cannot be undone.`}
        confirmText="Delete"
        variant="destructive"
      />

      {isEditing && <ProjectForm project={project} onClose={() => setIsEditing(false)} />}
    </>
  )
}
