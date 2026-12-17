// Admin dashboard combines analytics, storage health, location management, and per-admin calendar configuration.
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { Database, HardDrive } from 'lucide-react'
import { useInquiryAnalytics, useStorageUsage } from '../hooks/useDashboard'
import { LocationManager } from '../../contact/components/LocationManager'
import { CalendarConfigManager } from '../components/CalendarConfigManager'
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card'

const analyticsSkeletonHeights = ['35%', '70%', '50%', '85%', '60%']

const formatProjectAxisLabel = (value: string) =>
  value.length > 10 ? `${value.substring(0, 10)}...` : value

export default function AdminDashboard() {
  const { data: analytics, isLoading: analyticsLoading } = useInquiryAnalytics()
  const { data: storageInfo, isLoading: storageLoading } = useStorageUsage('project-images')

  const renderStorageContent = () => {
    if (storageLoading) {
      return (
        <div className="animate-pulse space-y-3">
          <div className="h-4 bg-muted rounded w-3/4" />
          <div className="h-4 bg-muted rounded w-1/2" />
        </div>
      )
    }

    if (!storageInfo) {
      return (
        <div className="p-4 bg-destructive/10 rounded-lg text-destructive text-sm font-medium">
          Unable to load storage metrics. Is the 'project-images' bucket public/created?
        </div>
      )
    }

    return (
      <div className="space-y-4">
        <div className="p-4 bg-muted/50 rounded-lg border border-border/50">
          <p className="text-sm font-medium text-muted-foreground mb-1">Bucket Name</p>
          <p className="text-xl font-mono">{storageInfo.name}</p>
        </div>
        <div className="p-4 bg-muted/50 rounded-lg border border-border/50">
          <p className="text-sm font-medium text-muted-foreground mb-1">Storage Usage</p>
          <p className="text-xl font-mono">
            {(storageInfo.size / (1024 * 1024)).toFixed(2)} MB / 1,000 MB
          </p>
        </div>
      </div>
    )
  }

  const renderAnalyticsContent = () => {
    if (analyticsLoading) {
      return (
        <div className="flex items-end justify-between h-[300px] animate-pulse">
          {analyticsSkeletonHeights.map((height) => (
            <div key={height} className="bg-muted w-16" style={{ height }} />
          ))}
        </div>
      )
    }

    if (!analytics || analytics.length === 0) {
      return (
        <div className="h-[300px] flex items-center justify-center text-muted-foreground">
          No inquiry metrics available yet.
        </div>
      )
    }

    return (
      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%" minHeight={300}>
          <BarChart data={analytics} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.3} />
            <XAxis
              dataKey="name"
              tickFormatter={formatProjectAxisLabel}
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'currentColor', fontSize: 12 }}
              dy={10}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'currentColor', fontSize: 12 }}
            />
            <Tooltip
              cursor={{ fill: 'transparent' }}
              contentStyle={{
                borderRadius: '8px',
                border: 'none',
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
              }}
            />
            <Bar
              dataKey="count"
              fill="hsl(var(--primary))"
              radius={[4, 4, 0, 0]}
              maxBarSize={60}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-primary">Admin Control Panel</h1>
        <p className="text-muted-foreground text-lg">
          Manage your properties, bookings, and system health.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Storage Metrics Panel */}
        <Card className="lg:col-span-1 flex flex-col justify-between">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg flex items-center gap-2">
              <HardDrive className="h-5 w-5 text-primary" />
              Supabase Storage Health
            </CardTitle>
          </CardHeader>
          <CardContent>
            {renderStorageContent()}
          </CardContent>
        </Card>

        {/* Analytics Main Panel */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="min-h-[400px]">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Database className="h-5 w-5 text-primary" />
                Inquiries per Project
              </CardTitle>
            </CardHeader>
            <CardContent>
              {renderAnalyticsContent()}
            </CardContent>
          </Card>

          <LocationManager />
          <CalendarConfigManager />
        </div>
      </div>
    </div>
  )
}
