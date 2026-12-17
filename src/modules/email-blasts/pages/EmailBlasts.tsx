import { Badge } from '@/shared/ui/badge'

export default function EmailBlasts() {
  return (
    <div className="container mx-auto px-4 py-12 text-center h-[50vh] flex flex-col items-center justify-center">
      <h1 className="text-4xl font-extrabold text-primary mb-4">Email Blasts Engine</h1>
      <p className="text-xl text-muted-foreground mb-8">
        This page will eventually handle robust batched email dispatches via Resend.
      </p>
      <Badge variant="secondary" className="px-6 py-2 text-sm tracking-widest uppercase">
        Coming Soon!
      </Badge>
    </div>
  )
}
