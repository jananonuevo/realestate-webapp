import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { fetchLocations, createLocation, deleteLocation } from '../services/locations.service'
import { toast } from 'react-hot-toast'

const getErrorMessage = (error: unknown) => error instanceof Error ? error.message : 'Unknown error'

export const useLocations = () => {
  return useQuery({
    queryKey: ['locations'],
    queryFn: fetchLocations,
  })
}

export const useCreateLocation = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: createLocation,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['locations'] })
      toast.success('Location added successfully!')
    },
    onError: (error: unknown) => {
      toast.error(`Failed to add location: ${getErrorMessage(error)}`)
    }
  })
}

export const useDeleteLocation = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: deleteLocation,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['locations'] })
      toast.success('Location deleted successfully!')
    },
    onError: (error: unknown) => {
      toast.error(`Failed to delete location: ${getErrorMessage(error)}`)
    }
  })
}
