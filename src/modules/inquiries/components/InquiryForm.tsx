import { useState } from 'react'
import { useForm, useWatch, type SubmitHandler } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { InquirySchema, type InquiryFormValues, HELP_OPTIONS } from '../types'
import { useSubmitInquiry } from '../hooks/useInquiries'
import { useProjects } from '@/modules/projects/hooks/useProjects'
import { Button } from '@/shared/ui/button'
import { Card, CardContent } from '@/shared/ui/card'
import { Input } from '@/shared/ui/input'
import { Label } from '@/shared/ui/label'
import { Select } from '@/shared/ui/select'
import { Textarea } from '@/shared/ui/textarea'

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
  submitLabel = 'Submit Inquiry',
}: InquiryFormProps) => {
  const [success, setSuccess] = useState(false)
  const { data: projects, isLoading: projectsLoading } = useProjects()
  const { mutateAsync: submit, isPending } = useSubmitInquiry()

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    control,
  } = useForm<InquiryFormValues>({
    resolver: zodResolver(InquirySchema),
    defaultValues: {
      firstname: initialData?.firstname || '',
      lastname: initialData?.lastname || '',
      email: initialData?.email || '',
      contact_number: initialData?.contact_number?.toString() || '',
      project_id: initialData?.project_id || '',
      message: initialData?.message || '',
      help_options: initialData?.help_options || [],
    },
  })

  const currentHelpOptions = useWatch({ control, name: 'help_options' }) || []

  const toggleOption = (id: string) => {
    if (currentHelpOptions.includes(id)) {
      setValue('help_options', currentHelpOptions.filter((opt) => opt !== id), {
        shouldValidate: true,
      })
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
      <Card className="bg-primary/10 border-primary/20 text-center">
        <CardContent className="p-8 space-y-4">
          <h3 className="text-2xl font-bold text-primary">Thank You!</h3>
          <p className="text-muted-foreground">
            Your inquiry has been submitted successfully. We will get back to you shortly.
          </p>
          <Button variant="link" onClick={() => setSuccess(false)}>
            Submit another inquiry
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardContent className="p-6 md:p-8">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="inquiry-firstname">First Name</Label>
              <Input id="inquiry-firstname" {...register('firstname')} />
              {errors.firstname && (
                <p className="text-sm text-destructive">{errors.firstname.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="inquiry-lastname">Last Name</Label>
              <Input id="inquiry-lastname" {...register('lastname')} />
              {errors.lastname && (
                <p className="text-sm text-destructive">{errors.lastname.message}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="inquiry-email">Email Address</Label>
              <Input id="inquiry-email" type="email" {...register('email')} />
              {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="inquiry-phone">Contact Number</Label>
              <Input id="inquiry-phone" type="text" {...register('contact_number')} />
              {errors.contact_number && (
                <p className="text-sm text-destructive">{errors.contact_number.message}</p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="inquiry-project">Project Interest</Label>
            <Select id="inquiry-project" {...register('project_id')} disabled={projectsLoading}>
              <option value="">General Inquiry (No specific project)</option>
              {projects?.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </Select>
            {errors.project_id && (
              <p className="text-sm text-destructive">{errors.project_id.message}</p>
            )}
          </div>

          <div className="space-y-3">
            <Label>How can we help you?</Label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {HELP_OPTIONS.map((opt) => (
                <label
                  key={opt.id}
                  className="flex items-start space-x-3 rounded-md border p-4 hover:bg-muted/50 transition-colors cursor-pointer"
                >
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
            <Label htmlFor="inquiry-message">Message (Optional if simple inquiry)</Label>
            <Textarea id="inquiry-message" {...register('message')} rows={4} />
            {errors.message && (
              <p className="text-sm text-destructive">{errors.message.message}</p>
            )}
          </div>

          <Button type="submit" size="lg" disabled={isPending} className="w-full">
            {isPending ? 'Processing...' : submitLabel}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
