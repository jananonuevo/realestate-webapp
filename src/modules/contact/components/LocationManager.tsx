import { useState } from 'react'
import { MapPin, Plus, Trash2, Globe } from 'lucide-react'
import { useLocations, useCreateLocation, useDeleteLocation } from '../hooks/useLocations'
import { ConfirmationDialog } from '@/shared/ui/ConfirmationDialog'
import { Button } from '@/shared/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card'
import { Input } from '@/shared/ui/input'
import { Label } from '@/shared/ui/label'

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
    <Card className="overflow-hidden">
      <CardHeader className="border-b flex-row items-center justify-between space-y-0 bg-muted/30">
        <CardTitle className="text-lg flex items-center gap-2">
          <MapPin className="h-5 w-5 text-primary" />
          Office Locations
        </CardTitle>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsAdding(!isAdding)}
          className="rounded-full text-primary"
          title="Add New Location"
        >
          <Plus size={20} />
        </Button>
      </CardHeader>

      <CardContent className="p-6 space-y-4">
        {isAdding && (
          <form
            onSubmit={handleAdd}
            className="p-4 border rounded-lg bg-muted/10 space-y-3 animate-in fade-in slide-in-from-top-2 duration-200"
          >
            <div className="space-y-1">
              <Label
                htmlFor="location-name"
                className="text-xs font-semibold uppercase tracking-wider text-muted-foreground"
              >
                Location Name
              </Label>
              <Input
                id="location-name"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="e.g. BGC Corporate Center"
                required
              />
            </div>
            <div className="space-y-1">
              <Label
                htmlFor="location-url"
                className="text-xs font-semibold uppercase tracking-wider text-muted-foreground"
              >
                Google Maps Iframe URL
              </Label>
              <Input
                id="location-url"
                value={newUrl}
                onChange={(e) => setNewUrl(e.target.value)}
                placeholder="https://maps.google.com/maps?q=..."
                required
              />
            </div>
            <div className="flex gap-2 pt-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setIsAdding(false)}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button type="submit" size="sm" disabled={createMutation.isPending} className="flex-1">
                {createMutation.isPending ? 'Saving...' : 'Save Location'}
              </Button>
            </div>
          </form>
        )}

        {isLoading ? (
          <div className="space-y-2 animate-pulse">
            {[1, 2].map((i) => (
              <div key={i} className="h-12 bg-muted rounded-md" />
            ))}
          </div>
        ) : !locations?.length ? (
          <p className="text-center text-sm text-muted-foreground py-4">No locations added yet.</p>
        ) : (
          <div className="divide-y border rounded-lg">
            {locations.map((loc) => (
              <div
                key={loc.id}
                className="flex items-center justify-between p-3 group hover:bg-muted/30 transition-colors"
              >
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                    <Globe size={14} />
                  </div>
                  <div className="overflow-hidden">
                    <p className="text-sm font-semibold truncate">{loc.name}</p>
                    <p className="text-[10px] text-muted-foreground truncate">
                      {loc.iframe_url.substring(0, 50)}...
                    </p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setDeleteTarget(loc.id)}
                  className="text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                  title="Delete Location"
                >
                  <Trash2 size={16} />
                </Button>
              </div>
            ))}
          </div>
        )}
      </CardContent>

      <ConfirmationDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete Location"
        description="Are you sure you want to remove this office location? This will affect the contact page."
        confirmText="Delete"
        variant="destructive"
      />
    </Card>
  )
}
