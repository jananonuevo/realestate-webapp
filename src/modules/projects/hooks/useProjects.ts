import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { 
  fetchFeaturedProjects, 
  fetchProjects, 
  fetchProjectById, 
  createProject, 
  updateProject, 
  deleteProject,
  uploadProjectImages,
} from '../services/projects.service'
import { toast } from 'react-hot-toast'
import { getErrorMessage } from '@/shared/lib/error'
import type { Project } from '../types'

export const useFeaturedProjects = () => {
  return useQuery({
    queryKey: ['projects', 'featured'],
    queryFn: fetchFeaturedProjects,
    staleTime: 5 * 60 * 1000, // 5 minutes
  })
}

export const useProjects = (searchQuery: string = '') => {
  return useQuery({
    queryKey: ['projects', 'search', searchQuery],
    queryFn: () => fetchProjects(searchQuery),
  })
}

export const useProject = (id: string) => {
  return useQuery({
    queryKey: ['projects', id],
    queryFn: () => fetchProjectById(id),
    enabled: !!id,
  })
}

export const useCreateProject = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: createProject,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] })
      toast.success('Project created successfully!')
    },
    onError: (error: unknown) => {
      toast.error(`Failed to create project: ${getErrorMessage(error)}`)
    }
  })
}

export const useUpdateProject = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, project }: { id: string, project: Partial<Project> }) => updateProject(id, project),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['projects'] })
      queryClient.invalidateQueries({ queryKey: ['projects', variables.id] })
      toast.success('Project updated successfully!')
    },
    onError: (error: unknown) => {
      toast.error(`Failed to update project: ${getErrorMessage(error)}`)
    }
  })
}

export const useDeleteProject = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: deleteProject,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] })
      toast.success('Project deleted successfully!')
    },
    onError: (error: unknown) => {
      toast.error(`Failed to delete project: ${getErrorMessage(error)}`)
    }
  })
}

export const useUploadProjectImages = () => {
  return useMutation({
    mutationFn: uploadProjectImages,
    onSuccess: () => {
      toast.success('Images uploaded successfully')
    },
    onError: (error: unknown) => {
      toast.error(`Error uploading images: ${getErrorMessage(error)}`)
    },
  })
}
