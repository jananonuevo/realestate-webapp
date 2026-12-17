import { useState, useMemo } from 'react'
import { Search, Mail, Phone, Building, MessageSquare, Clock, Filter, Edit2, Trash2 } from 'lucide-react'
import { useInquiries, useUpdateInquiry, useDeleteInquiry } from '../hooks/useInquiries'
import { InquiryForm } from '../components/InquiryForm'
import { ConfirmationDialog } from '@/shared/ui/ConfirmationDialog'
import { Badge } from '@/shared/ui/badge'
import { Button } from '@/shared/ui/button'
import { Card, CardContent } from '@/shared/ui/card'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/shared/ui/dialog'
import { Input } from '@/shared/ui/input'
import { getProjectName, formatInquiryDate } from '../utils/inquiry-helpers'
import type { Inquiry, InquiryFormValues } from '../types'

export default function InquiriesPage() {
  const { data: inquiries, isLoading } = useInquiries()
  const { mutateAsync: updateInquiry } = useUpdateInquiry()
  const { mutateAsync: deleteInquiry } = useDeleteInquiry()

  const [searchTerm, setSearchTerm] = useState('')
  const [editingInquiry, setEditingInquiry] = useState<Inquiry | null>(null)
  const [deletingInquiryId, setDeletingInquiryId] = useState<string | null>(null)

  const filteredInquiries = useMemo(() => {
    const search = searchTerm.toLowerCase()
    const matchesSearch = (inquiry: Inquiry) => {
      const fullName = `${inquiry.firstname} ${inquiry.lastname}`.toLowerCase()
      const projectName = getProjectName(inquiry.projects).toLowerCase()
      return fullName.includes(search) || projectName.includes(search)
    }

    return inquiries?.filter(matchesSearch) || []
  }, [inquiries, searchTerm])

  const handleDelete = async () => {
    if (deletingInquiryId) {
      await deleteInquiry(deletingInquiryId)
      setDeletingInquiryId(null)
    }
  }

  const handleUpdateInquiry = async (data: InquiryFormValues) => {
    if (!editingInquiry) return
    await updateInquiry({ id: editingInquiry.id, data })
  }

  const renderInquiriesList = () => {
    if (isLoading) {
      return (
        <div className="grid gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-48 bg-muted animate-pulse rounded-2xl" />
          ))}
        </div>
      )
    }

    if (filteredInquiries.length === 0) {
      return (
        <Card className="bg-muted/5 border-2 border-dashed rounded-2xl">
          <CardContent className="flex flex-col items-center justify-center py-20">
            <Filter className="w-12 h-12 text-muted-foreground mb-4 opacity-20" />
            <p className="text-muted-foreground text-lg font-medium text-center px-4">
              No inquiries match your search criteria. <br />
              <span className="text-sm">Try searching for a different name or project.</span>
            </p>
          </CardContent>
        </Card>
      )
    }

    return (
      <div className="grid gap-6">
        {filteredInquiries.map((inquiry) => (
          <Card
            key={inquiry.id}
            className="group rounded-2xl hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden"
          >
            {/* Actions Overlay */}
            <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity z-20">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setEditingInquiry(inquiry)}
                className="h-8 w-8 hover:bg-primary hover:text-white"
                title="Edit Inquiry"
              >
                <Edit2 className="w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={() => setDeletingInquiryId(inquiry.id)}
                className="h-8 w-8 hover:bg-destructive hover:text-white"
                title="Delete Inquiry"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>

            {/* Project Badge */}
            <Badge className="absolute top-0 left-0 rounded-none rounded-br-2xl px-6 py-2 bg-primary/10 text-primary hover:bg-primary/10 text-xs font-bold uppercase tracking-widest gap-2">
              <Building className="w-3 h-3" />
              {getProjectName(inquiry.projects)}
            </Badge>

            <CardContent className="p-6 md:p-8">
              <div className="flex flex-col lg:flex-row gap-8 pt-6">
                {/* Contact Info */}
                <div className="lg:w-1/3 space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xl">
                      {inquiry.firstname?.[0] || '?'}
                      {inquiry.lastname?.[0] || '?'}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">
                        {inquiry.firstname || 'Unknown'} {inquiry.lastname || ''}
                      </h3>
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
                    <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider mb-2">
                      Interested in:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {(inquiry.help_options || []).map((option, idx) => (
                        <Badge key={idx} variant="secondary" className="text-white px-3 py-1">
                          {option}
                        </Badge>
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
            </CardContent>
          </Card>
        ))}
      </div>
    )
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

      <Dialog open={!!editingInquiry} onOpenChange={(open) => !open && setEditingInquiry(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto p-6 md:p-8">
          <DialogHeader className="mb-2">
            <DialogTitle className="text-2xl text-primary">Edit Inquiry</DialogTitle>
          </DialogHeader>

          {editingInquiry && (
            <InquiryForm
              initialData={editingInquiry}
              submitLabel="Save Changes"
              onSuccess={() => setEditingInquiry(null)}
              onSubmitOverride={handleUpdateInquiry}
            />
          )}
        </DialogContent>
      </Dialog>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-primary">Customer Inquiries</h1>
          <p className="text-muted-foreground text-lg">
            Manage and respond to interest from potential clients.
          </p>
        </div>

        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search by name or project..."
            className="pl-10 h-12 rounded-xl shadow-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {renderInquiriesList()}
    </div>
  )
}
