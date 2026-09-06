import { useState } from 'react'
import { useLocations, useCreateLocation, useDeleteLocation } from '../hooks/useLocations'
import { MapPin, Plus, Trash2, Globe } from 'lucide-react'
import { ConfirmationDialog } from '@/shared/ui/ConfirmationDialog'

export const LocationManager = () => {
  const { data: locations, isLoading } = useLocations()
  const createMutation = useCreateLocation()
  const deleteMutation = useDeleteLocation()

  const [isAdding, setIsAdding] = useState(false)
  const [newName, setNewName] = useState('')
  const [newUrl, setNewUrl] = useState('')
  
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null)

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newName || !newUrl) return
    
    await createMutation.mutateAsync({ name: newName, iframe_url: newUrl })
    setNewName('')
    setNewUrl('')
    setIsAdding(false)
  }

  const handleDelete = async () => {
    if (deleteTarget) {
      await deleteMutation.mutateAsync(deleteTarget)
      setDeleteTarget(null)
    }
  }

  return (
    <div className="border bg-card rounded-xl shadow-sm overflow-hidden">
      <div className="p-6 border-b flex items-center justify-between bg-muted/30">
        <div className="flex items-center gap-2">
          <MapPin className="h-5 w-5 text-primary" />
          <h2 className="text-lg font-bold">Office Locations</h2>
        </div>
        <button 
          onClick={() => setIsAdding(!isAdding)}
          className="p-2 hover:bg-muted rounded-full transition-colors text-primary"
          title="Add New Location"
        >
          <Plus size={20} />
        </button>
      </div>

      <div className="p-6 space-y-4">
        {isAdding && (
          <form onSubmit={handleAdd} className="p-4 border rounded-lg bg-muted/10 space-y-3 animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="space-y-1">
              <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Location Name</label>
              <input 
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="e.g. BGC Corporate Center"
                className="w-full p-2 text-sm border rounded bg-background outline-none focus:ring-1 focus:ring-primary"
                required
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Google Maps Iframe URL</label>
              <input 
                value={newUrl}
                onChange={(e) => setNewUrl(e.target.value)}
                placeholder="https://maps.google.com/maps?q=..."
                className="w-full p-2 text-sm border rounded bg-background outline-none focus:ring-1 focus:ring-primary"
                required
              />
            </div>
            <div className="flex gap-2 pt-2">
              <button 
                type="button"
                onClick={() => setIsAdding(false)}
                className="flex-1 px-3 py-2 text-sm border rounded hover:bg-muted"
              >
                Cancel
              </button>
              <button 
                type="submit"
                disabled={createMutation.isPending}
                className="flex-1 px-3 py-2 text-sm bg-primary text-primary-foreground rounded hover:bg-primary/90 disabled:opacity-50"
              >
                {createMutation.isPending ? 'Saving...' : 'Save Location'}
              </button>
            </div>
          </form>
        )}

        {isLoading ? (
          <div className="space-y-2 animate-pulse">
            {[1, 2].map(i => <div key={i} className="h-12 bg-muted rounded-md" />)}
          </div>
        ) : !locations?.length ? (
          <p className="text-center text-sm text-muted-foreground py-4">No locations added yet.</p>
        ) : (
          <div className="divide-y border rounded-lg">
            {locations.map((loc) => (
              <div key={loc.id} className="flex items-center justify-between p-3 group hover:bg-muted/30 transition-colors">
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                    <Globe size={14} />
                  </div>
                  <div className="overflow-hidden">
                    <p className="text-sm font-semibold truncate">{loc.name}</p>
                    <p className="text-[10px] text-muted-foreground truncate">{loc.iframe_url.substring(0, 50)}...</p>
                  </div>
                </div>
                <button 
                  onClick={() => setDeleteTarget(loc.id)}
                  className="p-2 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                  title="Delete Location"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <ConfirmationDialog 
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete Location"
        description="Are you sure you want to remove this office location? This will affect the contact page."
        confirmText="Delete"
        variant="destructive"
      />
    </div>
  )
}
