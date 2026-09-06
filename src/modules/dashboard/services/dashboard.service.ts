import { supabase } from '@/shared/lib/supabase'

export interface InquiryStat {
  name: string
  count: number
}

interface ProjectAnalyticsRow {
  id: string
  name: string | null
}

interface InquiryAnalyticsRow {
  project_id: string | null
}

export const fetchInquiryAnalytics = async (): Promise<InquiryStat[]> => {
  const { data: projects, error: pError } = await supabase.from('projects').select('id, name')
  if (pError) throw pError

  const { data: inquiries, error: iError } = await supabase.from('inquiries').select('project_id')
  if (iError) throw iError

  const counts: Record<string, number> = {}
  const inquiryRows = (inquiries ?? []) as InquiryAnalyticsRow[]
  inquiryRows.forEach((inq) => {
    if (inq.project_id) {
      counts[inq.project_id] = (counts[inq.project_id] || 0) + 1
    }
  })

  const projectRows = (projects ?? []) as ProjectAnalyticsRow[]
  const stats = projectRows.map((p) => ({
    name: p.name || 'Unknown',
    count: counts[p.id] || 0
  }))

  return stats.sort((a, b) => b.count - a.count).slice(0, 10)
}

export interface StorageInfo {
  name: string
  size: number
}

export const fetchStorageUsage = async (bucketName: string = 'projects'): Promise<StorageInfo | null> => {
  const { data, error } = await supabase
    .rpc('get_size', { bucket_name: bucketName })

  if (error) {
    return null
  }

  return {
    name: bucketName,
    size: Number(data ?? 0),
  }
}
