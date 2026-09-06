import { useForm, useWatch, type SubmitHandler } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { InquirySchema, type InquiryFormValues, HELP_OPTIONS } from '../types'
import { useSubmitInquiry } from '../hooks/useInquiries'
import { useProjects } from '@/modules/projects/hooks/useProjects'
import { useState } from 'react'

interface InquiryFormProps {
  initialData?: Partial<InquiryFormValues>
  onSubmitOverride?: (data: InquiryFormValues) => Promise<void>
  onSuccess?: () => void
  submitLabel?: string
}

export const InquiryForm = ({ 
  initialData, 
  onSubmitOverride, 
  onSuccess,
  submitLabel = 'Submit Inquiry' 
}: InquiryFormProps) => {
  const [success, setSuccess] = useState(false)
  const { data: projects, isLoading: projectsLoading } = useProjects()
  const { mutateAsync: submit, isPending } = useSubmitInquiry()

  const { register, handleSubmit, formState: { errors }, reset, setValue, control } = useForm<InquiryFormValues>({
    resolver: zodResolver(InquirySchema),
    defaultValues: { 
      firstname: initialData?.firstname || '',
      lastname: initialData?.lastname || '',
      email: initialData?.email || '',
      contact_number: initialData?.contact_number?.toString() || '',
      project_id: initialData?.project_id || '',
      message: initialData?.message || '',
      help_options: initialData?.help_options || [] 
    }
  })

  const currentHelpOptions = useWatch({ control, name: 'help_options' }) || []

  const toggleOption = (id: string) => {
    if (currentHelpOptions.includes(id)) {
      setValue('help_options', currentHelpOptions.filter(opt => opt !== id), { shouldValidate: true })
    } else {
      setValue('help_options', [...currentHelpOptions, id], { shouldValidate: true })
    }
  }

  const onSubmit: SubmitHandler<InquiryFormValues> = async (data) => {
    try {
      if (onSubmitOverride) {
        await onSubmitOverride(data)
      } else {
        await submit(data)
      }
      
      if (onSuccess) {
        onSuccess()
      } else {
        setSuccess(true)
        reset()
      }
    } catch {
      // Error handled by mutation logic
    }
  }

  if (success) {
    return (
      <div className="p-8 text-center bg-primary/10 rounded-xl border border-primary/20">
        <h3 className="text-2xl font-bold text-primary mb-2">Thank You!</h3>
        <p className="text-muted-foreground">Your inquiry has been submitted successfully. We will get back to you shortly.</p>
        <button 
          onClick={() => setSuccess(false)}
          className="mt-6 text-sm font-medium text-primary hover:underline"
        >
          Submit another inquiry
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 bg-card p-6 md:p-8 rounded-xl border shadow-sm">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-medium">First Name</label>
          <input 
            {...register('firstname')} 
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
          {errors.firstname && <p className="text-sm text-destructive">{errors.firstname.message}</p>}
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">Last Name</label>
          <input 
            {...register('lastname')} 
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
          {errors.lastname && <p className="text-sm text-destructive">{errors.lastname.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-medium">Email Address</label>
          <input 
            type="email"
            {...register('email')} 
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
          {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">Contact Number</label>
          <input 
            type="text"
            {...register('contact_number')} 
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
          {errors.contact_number && <p className="text-sm text-destructive">{errors.contact_number.message}</p>}
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">Project Interest</label>
        <select 
          {...register('project_id')}
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50"
          disabled={projectsLoading}
        >
          <option value="">General Inquiry (No specific project)</option>
          {projects?.map(p => (
            <option key={p.id} value={p.id}>{p.name}</option>
          ))}
        </select>
        {errors.project_id && <p className="text-sm text-destructive">{errors.project_id.message}</p>}
      </div>

      <div className="space-y-3">
        <label className="text-sm font-medium">How can we help you?</label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {HELP_OPTIONS.map(opt => (
            <label key={opt.id} className="flex items-start space-x-3 space-y-0 rounded-md border p-4 hover:bg-muted/50 transition-colors cursor-pointer">
              <input 
                type="checkbox"
                className="mt-1 flex-shrink-0 h-4 w-4 rounded border-primary text-primary focus:ring-primary"
                checked={currentHelpOptions.includes(opt.id)}
                onChange={() => toggleOption(opt.id)}
              />
              <span className="font-normal text-sm">{opt.label}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">Message (Optional if simple inquiry)</label>
        <textarea 
          {...register('message')} 
          rows={4}
          className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
        {errors.message && <p className="text-sm text-destructive">{errors.message.message}</p>}
      </div>

      <button 
        type="submit" 
        disabled={isPending}
        className="w-full inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-8 disabled:opacity-50"
      >
        {isPending ? 'Processing...' : submitLabel}
      </button>
    </form>
  )
}
