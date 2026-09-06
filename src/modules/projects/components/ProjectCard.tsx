import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { Project } from '../types'
import { MapPin, Tag, Edit, Trash2 } from 'lucide-react'
import { useAuth } from '@/modules/auth/hooks/useAuth'
import { useDeleteProject } from '../hooks/useProjects'
import { ProjectForm } from './ProjectForm'
import { ConfirmationDialog } from '@/shared/ui/ConfirmationDialog'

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

  return (
    <>
      <Link 
        to={`/projects/${project.id}`}
        className="group relative flex flex-col rounded-xl border bg-card text-card-foreground shadow-sm overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 block"
      >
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
          <div className="absolute top-2 right-2 bg-primary text-primary-foreground text-[10px] font-bold px-2 py-1 rounded-full shadow uppercase tracking-wider">
            {project.type}
          </div>

          {user && (
            <div className="absolute top-2 left-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button 
                onClick={handleEdit}
                className="p-2 bg-background/90 text-foreground hover:text-primary rounded-full shadow-lg transition-colors"
                title="Edit Project"
              >
                <Edit size={14} />
              </button>
              <button 
                onClick={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                  setShowDeleteConfirm(true)
                }}
                className="p-2 bg-background/90 text-foreground hover:text-destructive rounded-full shadow-lg transition-colors"
                title="Delete Project"
              >
                <Trash2 size={14} />
              </button>
            </div>
          )}
        </div>
        <div className="p-5 flex-1 flex flex-col">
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
        </div>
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

      {isEditing && (
        <ProjectForm project={project} onClose={() => setIsEditing(false)} />
      )}
    </>
  )
}
