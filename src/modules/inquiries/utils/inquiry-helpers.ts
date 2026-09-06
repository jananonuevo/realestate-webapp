import { format } from 'date-fns'

interface InquiryProjectSummary {
  name?: string | null
}

export const getProjectName = (rawProject: InquiryProjectSummary | InquiryProjectSummary[] | null | undefined): string => {
  const projectObj = Array.isArray(rawProject) ? rawProject[0] : rawProject
  return projectObj?.name || 'General Inquiry'
}

export const formatInquiryDate = (dateString?: string): string => {
  if (!dateString) return 'No date'
  try {
    return format(new Date(dateString), 'MMM d, yyyy h:mm a')
  } catch {
    return 'Invalid date'
  }
}
