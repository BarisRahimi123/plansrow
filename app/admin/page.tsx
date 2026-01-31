'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { FolderKanban, FileText, Users, Eye, ArrowUpRight } from 'lucide-react'
import { supabase } from '@/lib/supabase/client'

interface Stats {
  projects: number
  blogs: number
  leads: number
}

interface RecentLead {
  id: string
  name: string
  email: string
  project_type: string | null
  created_at: string
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats>({ projects: 0, blogs: 0, leads: 0 })
  const [recentLeads, setRecentLeads] = useState<RecentLead[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchData()
  }, [])

  async function fetchData() {
    try {
      const [projectsRes, blogsRes, leadsRes, recentLeadsRes] = await Promise.all([
        supabase.from('projects').select('*', { count: 'exact', head: true }),
        supabase.from('blogs').select('*', { count: 'exact', head: true }),
        supabase.from('leads').select('*', { count: 'exact', head: true }),
        supabase.from('leads').select('*').order('created_at', { ascending: false }).limit(5),
      ])

      setStats({
        projects: projectsRes.count || 0,
        blogs: blogsRes.count || 0,
        leads: leadsRes.count || 0,
      })

      setRecentLeads(recentLeadsRes.data || [])
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const statCards = [
    { name: 'Total Projects', value: stats.projects, icon: FolderKanban, href: '/admin/projects', color: 'bg-primary-500' },
    { name: 'Blog Posts', value: stats.blogs, icon: FileText, href: '/admin/blog', color: 'bg-accent-500' },
    { name: 'Total Leads', value: stats.leads, icon: Users, href: '/admin/leads', color: 'bg-success-500' },
  ]

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500" />
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-neutral-900">Dashboard</h1>
        <p className="text-neutral-500">Welcome back! Here's an overview of your website.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        {statCards.map((stat) => (
          <Link
            key={stat.name}
            href={stat.href}
            className="bg-white rounded-xl border border-neutral-200 p-6 hover:shadow-medium transition-shadow"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <ArrowUpRight className="w-5 h-5 text-neutral-400" />
            </div>
            <div className="text-3xl font-bold text-neutral-900 mb-1">{stat.value}</div>
            <div className="text-neutral-500 text-sm">{stat.name}</div>
          </Link>
        ))}
      </div>

      {/* Recent Leads */}
      <div className="bg-white rounded-xl border border-neutral-200">
        <div className="px-6 py-4 border-b border-neutral-200 flex items-center justify-between">
          <h2 className="font-semibold text-neutral-900">Recent Leads</h2>
          <Link href="/admin/leads" className="text-sm text-primary-500 hover:underline">
            View all
          </Link>
        </div>
        <div className="divide-y divide-neutral-100">
          {recentLeads.length === 0 ? (
            <div className="p-6 text-center text-neutral-500">No leads yet</div>
          ) : (
            recentLeads.map((lead) => (
              <div key={lead.id} className="px-6 py-4 flex items-center justify-between">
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
                    {new Date(lead.created_at).toLocaleDateString()}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-2 gap-6">
        <Link
          href="/admin/projects"
          className="bg-primary-50 rounded-xl p-6 hover:bg-primary-100 transition-colors"
        >
          <FolderKanban className="w-8 h-8 text-primary-500 mb-4" />
          <h3 className="font-semibold text-neutral-900 mb-1">Add New Project</h3>
          <p className="text-sm text-neutral-600">Showcase your latest scanning work</p>
        </Link>
        <Link
          href="/admin/blog"
          className="bg-accent-50 rounded-xl p-6 hover:bg-accent-100 transition-colors"
        >
          <FileText className="w-8 h-8 text-accent-500 mb-4" />
          <h3 className="font-semibold text-neutral-900 mb-1">Write Blog Post</h3>
          <p className="text-sm text-neutral-600">Share industry insights and news</p>
        </Link>
      </div>
    </div>
  )
}
