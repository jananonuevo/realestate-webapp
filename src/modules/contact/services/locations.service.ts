import { supabase } from '@/shared/lib/supabase'
import type { Location, CreateLocation } from '../types'

export const fetchLocations = async (): Promise<Location[]> => {
  const { data, error } = await supabase
    .from('locations')
    .select('*')
    .order('created_at', { ascending: true })

  if (error) throw error
  return data || []
}

export const createLocation = async (location: CreateLocation): Promise<Location> => {
  const { data, error } = await supabase
    .from('locations')
    .insert([location])
    .select()
    .single()

  if (error) throw error
  return data
}

export const deleteLocation = async (id: string): Promise<void> => {
  const { error } = await supabase
    .from('locations')
    .delete()
    .eq('id', id)

  if (error) throw error
}
