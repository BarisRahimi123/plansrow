'use client'

import { useEffect, useState } from 'react'
import { Mail, Phone, Building, Calendar, MessageSquare, Trash2, Loader2 } from 'lucide-react'
import { supabase } from '@/lib/supabase/client'
import { formatDate } from '@/lib/utils'
import type { Lead } from '@/types'

export default function AdminLeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null)

  useEffect(() => {
    fetchLeads()
  }, [])

  async function fetchLeads() {
    const { data, error } = await supabase
      .from('leads')
      .select('*')
      .order('created_at', { ascending: false })

    if (data) setLeads(data)
    setIsLoading(false)
  }

  async function deleteLead(id: string) {
    setDeleteId(id)
    await supabase.from('leads').delete().eq('id', id)
    setDeleteId(null)
    setSelectedLead(null)
    fetchLeads()
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-neutral-900">Leads</h1>
        <p className="text-neutral-500">Contact form submissions from your website</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Leads List */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-neutral-200 overflow-hidden">
          {leads.length === 0 ? (
            <div className="p-12 text-center text-neutral-500">
              No leads yet. Leads will appear here when visitors submit the contact form.
            </div>
          ) : (
            <div className="divide-y divide-neutral-100">
              {leads.map((lead) => (
                <button
                  key={lead.id}
                  onClick={() => setSelectedLead(lead)}
                  className={`w-full px-6 py-4 text-left hover:bg-neutral-50 transition-colors ${
                    selectedLead?.id === lead.id ? 'bg-primary-50' : ''
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="font-medium text-neutral-900">{lead.name}</div>
                      <div className="text-sm text-neutral-500">{lead.email}</div>
                    </div>
                    <div className="text-right">
                      {lead.project_type && (
                        <span className="inline-block px-2 py-1 bg-neutral-100 text-neutral-600 text-xs rounded-full mb-1">
                          {lead.project_type}
                        </span>
                      )}
                      <div className="text-xs text-neutral-400">
                        {formatDate(lead.created_at)}
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Lead Details */}
        <div className="bg-white rounded-xl border border-neutral-200 p-6">
          {selectedLead ? (
            <div className="space-y-6">
              <div className="flex items-start justify-between">
                <h2 className="text-lg font-semibold text-neutral-900">{selectedLead.name}</h2>
                <button
                  onClick={() => deleteLead(selectedLead.id)}
                  disabled={deleteId === selectedLead.id}
                  className="p-2 text-neutral-400 hover:text-error-500 hover:bg-error-50 rounded-lg disabled:opacity-50"
                >
                  {deleteId === selectedLead.id ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Trash2 className="w-4 h-4" />
                  )}
                </button>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-neutral-400" />
                  <a href={`mailto:${selectedLead.email}`} className="text-primary-500 hover:underline">
                    {selectedLead.email}
                  </a>
                </div>

                {selectedLead.phone && (
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-neutral-400" />
                    <a href={`tel:${selectedLead.phone}`} className="text-neutral-700">
                      {selectedLead.phone}
                    </a>
                  </div>
                )}

                {selectedLead.company && (
                  <div className="flex items-center gap-3">
                    <Building className="w-5 h-5 text-neutral-400" />
                    <span className="text-neutral-700">{selectedLead.company}</span>
                  </div>
                )}

                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-neutral-400" />
                  <span className="text-neutral-700">{formatDate(selectedLead.created_at)}</span>
                </div>

                {selectedLead.project_type && (
                  <div className="pt-4 border-t border-neutral-100">
                    <div className="text-sm font-medium text-neutral-500 mb-1">Project Type</div>
                    <span className="inline-block px-3 py-1 bg-primary-50 text-primary-600 rounded-full text-sm">
                      {selectedLead.project_type}
                    </span>
                  </div>
                )}

                {selectedLead.message && (
                  <div className="pt-4 border-t border-neutral-100">
                    <div className="flex items-center gap-2 text-sm font-medium text-neutral-500 mb-2">
                      <MessageSquare className="w-4 h-4" />
                      Message
                    </div>
                    <p className="text-neutral-700 whitespace-pre-wrap">{selectedLead.message}</p>
                  </div>
                )}

                {selectedLead.source_page && (
                  <div className="pt-4 border-t border-neutral-100">
                    <div className="text-sm font-medium text-neutral-500 mb-1">Source</div>
                    <span className="text-neutral-700">{selectedLead.source_page}</span>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="text-center text-neutral-500 py-12">
              Select a lead to view details
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
