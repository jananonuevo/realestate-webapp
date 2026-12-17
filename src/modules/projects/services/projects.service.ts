import { supabase } from '@/shared/lib/supabase'
import type { Project } from '../types'

export const fetchFeaturedProjects = async (): Promise<Project[]> => {
  try {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .limit(10)

    if (error) throw error

    // Simulating randomness for featured properties
    const randomized = data ? [...data].sort(() => 0.5 - Math.random()).slice(0, 5) : []

    return randomized
  } catch (err) {
    console.error('Failed to fetch featured projects:', err)
    throw err
  }
}

export const fetchProjects = async (searchQuery?: string): Promise<Project[]> => {
  try {
    let query = supabase.from('projects').select('*').order('created_at', { ascending: false })
    if (searchQuery) {
      query = query.ilike('name', `%${searchQuery}%`)
    }
    const { data, error } = await query

    if (error) throw error
    return data ?? []
  } catch (err) {
    console.error('Failed to fetch projects:', err)
    throw err
  }
}

export const fetchProjectById = async (id: string): Promise<Project> => {
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('id', id)
    .single()

  if (error) throw error
  return data
}

export const createProject = async (project: Omit<Project, 'id'>): Promise<Project> => {
  const { data, error } = await supabase
    .from('projects')
    .insert([project])
    .select()
    .single()

  if (error) throw error
  return data
}

export const updateProject = async (id: string, project: Partial<Project>): Promise<Project> => {
  const { data, error } = await supabase
    .from('projects')
    .update(project)
    .eq('id', id)
    .select()
    .single()

  if (error) throw error
  return data
}

export const deleteProject = async (id: string): Promise<void> => {
  try {
    // 1. Fetch project to get image URLs
    const { data: project, error: fetchError } = await supabase
      .from('projects')
      .select('image_urls')
      .eq('id', id)
      .single()

    if (fetchError) throw fetchError

    // 2. Delete images from storage if any exist
    if (project?.image_urls && project.image_urls.length > 0) {
      const filePaths = project.image_urls.map((url: string) => {
        // Extract filename from URL: .../project-images/filename
        const parts = url.split('/')
        return parts[parts.length - 1]
      })

      const { error: storageError } = await supabase.storage
        .from('project-images')
        .remove(filePaths)

      if (storageError) {
        console.error('Failed to delete images from storage:', storageError)
        // We continue with database deletion even if storage cleanup fails partially
      }
    }

    // 3. Delete project record
    const { error: deleteError } = await supabase
      .from('projects')
      .delete()
      .eq('id', id)

    if (deleteError) throw deleteError
  } catch (err) {
    console.error('Failed to delete project:', err)
    throw err
  }
}

const uploadSingleProjectImage = async (file: File): Promise<string> => {
  const fileExt = file.name.split('.').pop()
  const fileName = `${Math.random().toString(36).substring(2, 15)}.${fileExt}`

  const { error: uploadError } = await supabase.storage
    .from('project-images')
    .upload(fileName, file)

  if (uploadError) throw uploadError

  const { data } = supabase.storage.from('project-images').getPublicUrl(fileName)
  return data.publicUrl
}

export const uploadProjectImages = async (files: File[]): Promise<string[]> => {
  return Promise.all(files.map(uploadSingleProjectImage))
}

