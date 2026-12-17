// Dashboard query hooks keep admin pages focused on rendering instead of Supabase calls.
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { fetchInquiryAnalytics, fetchStorageUsage } from '../services/dashboard.service'
import { fetchCurrentCalendarConfig, upsertCurrentCalendarConfig } from '../services/calendar-config.service'
import { toast } from 'react-hot-toast'
import { getErrorMessage } from '@/shared/lib/error'

export const useInquiryAnalytics = () => {
  return useQuery({
    queryKey: ['admin', 'inquiry-analytics'],
    queryFn: fetchInquiryAnalytics
  })
}

export const useStorageUsage = (bucketName: string) => {
  return useQuery({
    queryKey: ['admin', 'storage-usage', bucketName],
    queryFn: () => fetchStorageUsage(bucketName)
  })
}

export const useCalendarConfig = () => {
  return useQuery({
    queryKey: ['admin', 'calendar-config'],
    queryFn: fetchCurrentCalendarConfig
  })
}

export const useUpsertCalendarConfig = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: upsertCurrentCalendarConfig,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'calendar-config'] })
      toast.success('Calendar configuration saved')
    },
    onError: (error: unknown) => {
      toast.error(`Failed to save calendar configuration: ${getErrorMessage(error)}`)
    }
  })
}
