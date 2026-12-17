import type { ChangeEvent, MouseEvent } from 'react'
import { useForm, type SubmitHandler } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { X } from 'lucide-react'
import { ProjectSchema, type Project } from '../types'
import { useCreateProject, useUpdateProject, useUploadProjectImages } from '../hooks/useProjects'
import { Badge } from '@/shared/ui/badge'
import { Button } from '@/shared/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/shared/ui/dialog'
import { Input } from '@/shared/ui/input'
import { Label } from '@/shared/ui/label'
import { Select } from '@/shared/ui/select'
import { Textarea } from '@/shared/ui/textarea'

type ProjectFormValues = Omit<Project, 'id'>

const getSubmitButtonLabel = (isPending: boolean, isEditing: boolean) => {
  if (isPending) return 'Saving...'
  if (isEditing) return 'Update Project'
  return 'Create Project'
}

interface ProjectFormProps {
  project?: Project
  onClose: () => void
}

export const ProjectForm = ({ project, onClose }: ProjectFormProps) => {
  const isEditing = !!project
  const createMutation = useCreateProject()
  const updateMutation = useUpdateProject()
  const uploadImagesMutation = useUploadProjectImages()

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<ProjectFormValues>({
    resolver: zodResolver(ProjectSchema.omit({ id: true })),
    defaultValues: project
      ? {
          name: project.name,
          description: project.description,
          type: project.type,
          price: project.price,
          location: project.location,
          image_url: project.image_url,
          image_urls: project.image_urls || [],
        }
      : {
          type: 'Residential',
          image_urls: [],
        },
  })

  const onSubmit: SubmitHandler<ProjectFormValues> = async (data) => {
    try {
      if (isEditing) {
        await updateMutation.mutateAsync({ id: project.id, project: data })
      } else {
        await createMutation.mutateAsync(data)
      }
      onClose()
    } catch {
      // Error handled by mutation
    }
  }

  const image_urls = watch('image_urls') || []

  const handleFileUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files || files.length === 0) return

    try {
      const newUrls = await uploadImagesMutation.mutateAsync(Array.from(files))
      const updatedUrls = [...image_urls, ...newUrls]

      setValue('image_urls', updatedUrls, { shouldValidate: true })

      if (!watch('image_url') && updatedUrls.length > 0) {
        setValue('image_url', updatedUrls[0], { shouldValidate: true })
      }
    } catch {
      // Error handled by useUploadProjectImages
    }
  }

  const removeImage = (index: number) => {
    const updatedUrls = image_urls.filter((_, i) => i !== index)
    setValue('image_urls', updatedUrls, { shouldValidate: true })

    if (watch('image_url') === image_urls[index]) {
      setValue('image_url', updatedUrls[0] || '', { shouldValidate: true })
    }
  }

  const handleRemoveImageClick = (e: MouseEvent<HTMLButtonElement>, index: number) => {
    e.stopPropagation()
    removeImage(index)
  }

  const isPending = createMutation.isPending || updateMutation.isPending || uploadImagesMutation.isPending

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-lg p-0 overflow-hidden">
        <DialogHeader className="p-6 border-b">
          <DialogTitle>{isEditing ? 'Edit Project' : 'Add New Project'}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          <div className="space-y-2">
            <Label htmlFor="project-name">Project Name</Label>
            <Input id="project-name" {...register('name')} placeholder="e.g. Sunny Villas Phase 2" />
            {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="project-type">Type</Label>
              <Select id="project-type" {...register('type')}>
                <option value="Residential">Residential</option>
                <option value="Commercial">Commercial</option>
                <option value="Industrial">Industrial</option>
                <option value="Lot Only">Lot Only</option>
                <option value="Condominium">Condominium</option>
              </Select>
              {errors.type && <p className="text-sm text-destructive">{errors.type.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="project-price">Price (PHP)</Label>
              <Input
                id="project-price"
                type="number"
                {...register('price', { valueAsNumber: true })}
                placeholder="0.00"
              />
              {errors.price && <p className="text-sm text-destructive">{errors.price.message}</p>}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="project-location">Location</Label>
            <Input
              id="project-location"
              {...register('location')}
              placeholder="e.g. Quezon City, Metro Manila"
            />
            {errors.location && (
              <p className="text-sm text-destructive">{errors.location.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="project-images">Project Images (Multi-upload)</Label>
            <Input
              id="project-images"
              type="file"
              multiple
              accept="image/*"
              onChange={handleFileUpload}
              disabled={uploading}
            />

            {image_urls.length > 0 && (
              <div className="grid grid-cols-3 gap-2 mt-2">
                {image_urls.map((url, index) => (
                  <div
                    key={index}
                    className={`relative group aspect-square rounded-md overflow-hidden border cursor-pointer transition-all ${
                      watch('image_url') === url
                        ? 'ring-2 ring-primary ring-offset-2 scale-[0.98]'
                        : 'hover:opacity-90'
                    }`}
                    onClick={() => setValue('image_url', url, { shouldValidate: true })}
                    title="Click to set as header image"
                  >
                    <img src={url} alt={`Project ${index}`} className="w-full h-full object-cover" />
                    <Button
                      type="button"
                      size="icon"
                      variant="destructive"
                      onClick={(e) => handleRemoveImageClick(e, index)}
                      className="absolute top-1 right-1 h-5 w-5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10"
                    >
                      <X size={12} />
                    </Button>
                    {watch('image_url') === url && (
                      <Badge className="absolute top-1 left-1 text-[8px] px-1.5 py-0 rounded uppercase tracking-wider">
                        Header
                      </Badge>
                    )}
                  </div>
                ))}
              </div>
            )}
            {errors.image_urls && (
              <p className="text-sm text-destructive">{errors.image_urls.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="project-description">Description</Label>
            <Textarea
              id="project-description"
              {...register('description')}
              rows={4}
              placeholder="Detailed description of the project..."
            />
            {errors.description && (
              <p className="text-sm text-destructive">{errors.description.message}</p>
            )}
          </div>

          <div className="pt-4 flex gap-3">
            <Button type="button" variant="outline" onClick={onClose} className="flex-1">
              Cancel
            </Button>
            <Button type="submit" disabled={isPending} className="flex-1">
              {getSubmitButtonLabel(isPending, isEditing)}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
