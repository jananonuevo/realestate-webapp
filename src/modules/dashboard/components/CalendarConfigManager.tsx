// Dashboard panel for managing the current admin's Google Calendar target.
import { CalendarCog, Save } from 'lucide-react'
import { useCalendarConfig, useUpsertCalendarConfig } from '../hooks/useDashboard'
import { Button } from '@/shared/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/ui/card'
import { Input } from '@/shared/ui/input'
import { Label } from '@/shared/ui/label'

export const CalendarConfigManager = () => {
  const { data: config, isLoading } = useCalendarConfig()
  const saveConfig = useUpsertCalendarConfig()

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const calendarId = String(formData.get('calendar_id') ?? '')

    if (!calendarId.trim()) return

    await saveConfig.mutateAsync(calendarId)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <CalendarCog className="h-5 w-5 text-primary" />
          Calendar Configuration
        </CardTitle>
        <CardDescription>
          Configure the Google Calendar where your confirmed appointments are created.
        </CardDescription>
      </CardHeader>

      <CardContent>
        {isLoading ? (
          <div className="space-y-3 animate-pulse">
            <div className="h-4 bg-muted rounded w-2/3" />
            <div className="h-10 bg-muted rounded" />
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Admin Email
              </Label>
              <Input
                value={config?.email ?? 'Signed-in account'}
                disabled
                className="bg-muted text-muted-foreground"
              />
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="calendar-id"
                className="text-xs font-semibold uppercase tracking-wider text-muted-foreground"
              >
                Google Calendar ID
              </Label>
              <Input
                id="calendar-id"
                key={config?.calendar_id ?? 'empty-calendar-id'}
                name="calendar_id"
                defaultValue={config?.calendar_id ?? ''}
                placeholder="primary or calendar-id@group.calendar.google.com"
              />
            </div>

            <Button type="submit" disabled={saveConfig.isPending}>
              <Save className="h-4 w-4" />
              {saveConfig.isPending ? 'Saving...' : 'Save Calendar'}
            </Button>
          </form>
        )}
      </CardContent>
    </Card>
  )
}
