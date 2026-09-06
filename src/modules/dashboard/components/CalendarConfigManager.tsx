// Dashboard panel for managing the current admin's Google Calendar target.
import { CalendarCog, Save } from 'lucide-react'
import { useCalendarConfig, useUpsertCalendarConfig } from '../hooks/useDashboard'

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
    <section className="border bg-card rounded-xl shadow-sm p-6">
      <div className="flex items-center gap-2 mb-4">
        <CalendarCog className="h-5 w-5 text-primary" />
        <h2 className="text-lg font-bold">Calendar Configuration</h2>
      </div>

      <p className="text-sm text-muted-foreground mb-6">
        Configure the Google Calendar where your confirmed appointments are created.
      </p>

      {isLoading ? (
        <div className="space-y-3 animate-pulse">
          <div className="h-4 bg-muted rounded w-2/3" />
          <div className="h-10 bg-muted rounded" />
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Admin Email
            </label>
            <input
              value={config?.email ?? 'Signed-in account'}
              disabled
              className="h-10 w-full rounded-md border border-input bg-muted px-3 text-sm text-muted-foreground"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Google Calendar ID
            </label>
            <input
              key={config?.calendar_id ?? 'empty-calendar-id'}
              name="calendar_id"
              defaultValue={config?.calendar_id ?? ''}
              placeholder="primary or calendar-id@group.calendar.google.com"
              className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>

          <button
            type="submit"
            disabled={saveConfig.isPending}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50"
          >
            <Save className="h-4 w-4" />
            {saveConfig.isPending ? 'Saving...' : 'Save Calendar'}
          </button>
        </form>
      )}
    </section>
  )
}
