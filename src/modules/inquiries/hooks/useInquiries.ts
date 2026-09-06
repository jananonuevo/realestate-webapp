import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getInquiries, submitInquiry, updateInquiry, deleteInquiry } from '../services/inquiries.service'
import { toast } from 'react-hot-toast'
import type { InquiryFormValues } from '../types'

const getErrorMessage = (error: unknown) => error instanceof Error ? error.message : 'Unknown error'

export const useInquiries = () => {
  return useQuery({
    queryKey: ['inquiries'],
    queryFn: getInquiries
  })
}

export const useSubmitInquiry = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: submitInquiry,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['inquiries'] })
      toast.success('Inquiry submitted successfully')
    }
  })
}

export const useUpdateInquiry = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<InquiryFormValues> }) => 
      updateInquiry(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['inquiries'] })
      toast.success('Inquiry updated successfully')
    },
    onError: (error: unknown) => {
      toast.error(`Failed to update inquiry: ${getErrorMessage(error)}`)
    }
  })
}

export const useDeleteInquiry = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: deleteInquiry,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['inquiries'] })
      toast.success('Inquiry deleted successfully')
    },
    onError: (error: unknown) => {
      toast.error(`Failed to delete inquiry: ${getErrorMessage(error)}`)
    }
  })
}
