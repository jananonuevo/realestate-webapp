import { useState } from 'react'
import { useForm, type SubmitHandler } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { ProjectSchema, type Project } from '../types'
import { useCreateProject, useUpdateProject } from '../hooks/useProjects'
import { X } from 'lucide-react'
import { supabase } from '@/shared/lib/supabase'
import { toast } from 'react-hot-toast'

type ProjectFormValues = Omit<Project, 'id'>

const getErrorMessage = (error: unknown) => error instanceof Error ? error.message : 'Unknown error'

interface ProjectFormProps {
  project?: Project
  onClose: () => void
}

export const ProjectForm = ({ project, onClose }: ProjectFormProps) => {
  const isEditing = !!project
  const createMutation = useCreateProject()
  const updateMutation = useUpdateProject()

  const { register, handleSubmit, formState: { errors }, setValue, watch } = useForm<ProjectFormValues>({
    resolver: zodResolver(ProjectSchema.omit({ id: true })),
    defaultValues: project ? {
      name: project.name,
      description: project.description,
      type: project.type,
      price: project.price,
      location: project.location,
      image_url: project.image_url,
      image_urls: project.image_urls || [],
    } : {
      type: 'Residential',
      image_urls: [],
    }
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

  const [uploading, setUploading] = useState(false)
  const image_urls = watch('image_urls') || []

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files || files.length === 0) return

    setUploading(true)
    const toastId = toast.loading(`Uploading ${files.length} image(s)...`)

    try {
      const uploadPromises = Array.from(files).map(async (file) => {
        const fileExt = file.name.split('.').pop()
        const fileName = `${Math.random().toString(36).substring(2, 15)}.${fileExt}`
        const filePath = `${fileName}`

        const { error: uploadError } = await supabase.storage
          .from('project-images')
          .upload(filePath, file)

        if (uploadError) throw uploadError

        const { data } = supabase.storage.from('project-images').getPublicUrl(filePath)
        return data.publicUrl
      })

      const newUrls = await Promise.all(uploadPromises)
      const updatedUrls = [...image_urls, ...newUrls]
      
      setValue('image_urls', updatedUrls, { shouldValidate: true })
      
      // Also set the first image as the main image if one isn't set
      if (!watch('image_url') && updatedUrls.length > 0) {
        setValue('image_url', updatedUrls[0], { shouldValidate: true })
      }

      toast.success('Images uploaded successfully', { id: toastId })
    } catch (error: unknown) {
      toast.error(`Error uploading images: ${getErrorMessage(error)}`, { id: toastId })
    } finally {
      setUploading(false)
    }
  }

  const removeImage = (index: number) => {
    const updatedUrls = image_urls.filter((_, i) => i !== index)
    setValue('image_urls', updatedUrls, { shouldValidate: true })
    
    // If the removed image was the main image, update it
    if (watch('image_url') === image_urls[index]) {
      setValue('image_url', updatedUrls[0] || '', { shouldValidate: true })
    }
  }

  const isPending = createMutation.isPending || updateMutation.isPending || uploading

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
      <div className="bg-card w-full max-w-lg rounded-xl border shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-bold">{isEditing ? 'Edit Project' : 'Add New Project'}</h2>
          <button onClick={onClose} className="p-2 hover:bg-muted rounded-full transition-colors">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          <div className="space-y-2">
            <label className="text-sm font-medium">Project Name</label>
            <input 
              {...register('name')} 
              placeholder="e.g. Sunny Villas Phase 2"
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Type</label>
              <select 
                {...register('type')}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <option value="Residential">Residential</option>
                <option value="Commercial">Commercial</option>
                <option value="Industrial">Industrial</option>
                <option value="Lot Only">Lot Only</option>
                <option value="Condominium">Condominium</option>
              </select>
              {errors.type && <p className="text-sm text-destructive">{errors.type.message}</p>}
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Price (PHP)</label>
              <input 
                type="number"
                {...register('price', { valueAsNumber: true })} 
                placeholder="0.00"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
              {errors.price && <p className="text-sm text-destructive">{errors.price.message}</p>}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Location</label>
            <input 
              {...register('location')} 
              placeholder="e.g. Quezon City, Metro Manila"
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            {errors.location && <p className="text-sm text-destructive">{errors.location.message}</p>}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Project Images (Multi-upload)</label>
            <input 
              type="file"
              multiple
              accept="image/*"
              onChange={handleFileUpload}
              disabled={uploading}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:opacity-50"
            />
            
            {image_urls.length > 0 && (
              <div className="grid grid-cols-3 gap-2 mt-2">
                {image_urls.map((url, index) => (
                  <div 
                    key={index} 
                    className={`relative group aspect-square rounded-md overflow-hidden border cursor-pointer transition-all ${
                      watch('image_url') === url ? 'ring-2 ring-primary ring-offset-2 scale-[0.98]' : 'hover:opacity-90'
                    }`}
                    onClick={() => setValue('image_url', url, { shouldValidate: true })}
                    title="Click to set as header image"
                  >
                    <img src={url} alt={`Project ${index}`} className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        removeImage(index)
                      }}
                      className="absolute top-1 right-1 p-1 bg-destructive text-destructive-foreground rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10"
                    >
                      <X size={12} />
                    </button>
                    {watch('image_url') === url && (
                      <div className="absolute top-1 left-1 bg-primary text-[8px] text-white px-1.5 py-0.5 rounded shadow-sm font-bold uppercase tracking-wider">
                        Header
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
            {errors.image_urls && <p className="text-sm text-destructive">{errors.image_urls.message}</p>}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Description</label>
            <textarea 
              {...register('description')} 
              rows={4}
              placeholder="Detailed description of the project..."
              className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            {errors.description && <p className="text-sm text-destructive">{errors.description.message}</p>}
          </div>

          <div className="pt-4 flex gap-3">
            <button 
              type="button" 
              onClick={onClose}
              className="flex-1 h-10 rounded-md border border-input bg-background hover:bg-muted text-sm font-medium transition-colors"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              disabled={isPending}
              className="flex-1 h-10 rounded-md bg-primary text-primary-foreground hover:bg-primary/90 text-sm font-medium transition-colors disabled:opacity-50"
            >
              {isPending ? 'Saving...' : isEditing ? 'Update Project' : 'Create Project'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
