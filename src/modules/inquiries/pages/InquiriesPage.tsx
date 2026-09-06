import { useState, useMemo } from 'react'
import { useInquiries, useUpdateInquiry, useDeleteInquiry } from '../hooks/useInquiries'
import { Search, Mail, Phone, Building, MessageSquare, Clock, Filter, Edit2, Trash2, X } from 'lucide-react'
import * as Dialog from '@radix-ui/react-dialog'
import { InquiryForm } from '../components/InquiryForm'
import { ConfirmationDialog } from '@/shared/ui/ConfirmationDialog'
import { getProjectName, formatInquiryDate } from '../utils/inquiry-helpers'
import type { Inquiry } from '../types'

export default function InquiriesPage() {
  const { data: inquiries, isLoading } = useInquiries()
  const { mutateAsync: updateInquiry } = useUpdateInquiry()
  const { mutateAsync: deleteInquiry } = useDeleteInquiry()

  const [searchTerm, setSearchTerm] = useState('')
  const [editingInquiry, setEditingInquiry] = useState<Inquiry | null>(null)
  const [deletingInquiryId, setDeletingInquiryId] = useState<string | null>(null)

  const filteredInquiries = useMemo(() => {
    return inquiries?.filter((inquiry) => {
      const fullName = `${inquiry.firstname} ${inquiry.lastname}`.toLowerCase()

      // Handle both object and array results from Supabase join
      const rawProject = inquiry.projects
      const projectName = getProjectName(rawProject).toLowerCase()

      const search = searchTerm.toLowerCase()
      return fullName.includes(search) || projectName.includes(search)
    }) || []
  }, [inquiries, searchTerm])

  const handleDelete = async () => {
    if (deletingInquiryId) {
      await deleteInquiry(deletingInquiryId)
      setDeletingInquiryId(null)
    }
  }

  return (
    <div className="space-y-8">
      <ConfirmationDialog
        isOpen={!!deletingInquiryId}
        onClose={() => setDeletingInquiryId(null)}
        onConfirm={handleDelete}
        title="Delete Inquiry"
        description="Are you sure you want to delete this inquiry? This action cannot be undone."
        confirmText="Delete"
        variant="destructive"
      />

      <Dialog.Root open={!!editingInquiry} onOpenChange={(open) => !open && setEditingInquiry(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 bg-black/60 z-50 backdrop-blur-sm" />
          <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl z-50 max-h-[90vh] overflow-y-auto outline-none p-4">
            <div className="bg-background rounded-2xl overflow-hidden relative shadow-2xl border">
              <div className="p-6 md:p-8">
                <div className="flex items-center justify-between mb-6">
                  <Dialog.Title className="text-2xl font-bold text-primary">Edit Inquiry</Dialog.Title>
                  <Dialog.Close asChild>
                    <button className="p-2 hover:bg-muted rounded-full transition-colors">
                      <X className="w-5 h-5" />
                    </button>
                  </Dialog.Close>
                </div>

                {editingInquiry && (
                  <InquiryForm
                    initialData={editingInquiry}
                    submitLabel="Save Changes"
                    onSuccess={() => setEditingInquiry(null)}
                    onSubmitOverride={async (data) => {
                      await updateInquiry({ id: editingInquiry.id, data })
                    }}
                  />
                )}
              </div>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-primary">Customer Inquiries</h1>
          <p className="text-muted-foreground text-lg">Manage and respond to interest from potential clients.</p>
        </div>

        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search by name or project..."
            className="w-full pl-10 pr-4 py-3 bg-card border rounded-xl shadow-sm focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {isLoading ? (
        <div className="grid gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-48 bg-muted animate-pulse rounded-2xl" />
          ))}
        </div>
      ) : filteredInquiries.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 bg-muted/5 rounded-2xl border-2 border-dashed">
          <Filter className="w-12 h-12 text-muted-foreground mb-4 opacity-20" />
          <p className="text-muted-foreground text-lg font-medium text-center px-4">
            No inquiries match your search criteria. <br />
            <span className="text-sm">Try searching for a different name or project.</span>
          </p>
        </div>
      ) : (
        <div className="grid gap-6">
          {filteredInquiries.map((inquiry) => (
            <div
              key={inquiry.id}
              className="group bg-card border rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden"
            >
              {/* Actions Overlay */}
              <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity z-20">
                <button
                  onClick={() => setEditingInquiry(inquiry)}
                  className="p-2 bg-background border rounded-lg hover:bg-primary hover:text-white transition-all shadow-sm"
                  title="Edit Inquiry"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setDeletingInquiryId(inquiry.id)}
                  className="p-2 bg-background border rounded-lg hover:bg-destructive hover:text-white transition-all shadow-sm"
                  title="Delete Inquiry"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {/* Project Badge */}
              <div className="absolute top-0 left-0 px-6 py-2 bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest rounded-br-2xl flex items-center gap-2">
                <Building className="w-3 h-3" />
                {getProjectName(inquiry.projects)}
              </div>

              <div className="flex flex-col lg:flex-row gap-8 pt-6">
                {/* Contact Info */}
                <div className="lg:w-1/3 space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xl">
                      {inquiry.firstname?.[0] || '?'}{inquiry.lastname?.[0] || '?'}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">{inquiry.firstname || 'Unknown'} {inquiry.lastname || ''}</h3>
                      <div className="flex items-center gap-1 text-muted-foreground text-sm">
                        <Clock className="w-3 h-3" />
                        {formatInquiryDate(inquiry.created_at)}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <a
                      href={`mailto:${inquiry.email}`}
                      className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors text-sm font-medium"
                    >
                      <Mail className="w-4 h-4" />
                      {inquiry.email || 'No email'}
                    </a>
                    <a
                      href={`tel:${inquiry.contact_number}`}
                      className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors text-sm font-medium"
                    >
                      <Phone className="w-4 h-4" />
                      {inquiry.contact_number || 'No contact'}
                    </a>
                  </div>
                </div>

                {/* Message Content */}
                <div className="flex-1 space-y-6">
                  <div>
                    <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider mb-2">Interested in:</p>
                    <div className="flex flex-wrap gap-2">
                      {(inquiry.help_options || []).map((option, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-secondary text-secondary-foreground text-xs text-white font-medium rounded-full border border-border"
                        >
                          {option}
                        </span>
                      ))}
                      {(!inquiry.help_options || inquiry.help_options.length === 0) && (
                        <span className="text-xs text-muted-foreground">No options selected</span>
                      )}
                    </div>
                  </div>

                  {inquiry.message && (
                    <div className="bg-muted/30 rounded-xl p-4 border border-border/50">
                      <div className="flex items-center gap-2 mb-2 text-muted-foreground">
                        <MessageSquare className="w-4 h-4" />
                        <span className="text-xs font-bold uppercase tracking-wider">Message</span>
                      </div>
                      <p className="text-foreground leading-relaxed italic text-sm">
                        "{inquiry.message}"
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
