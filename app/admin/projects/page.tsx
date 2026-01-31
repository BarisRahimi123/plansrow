'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Plus, Pencil, Trash2, Eye, Star, StarOff, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { supabase } from '@/lib/supabase/client'
import type { Project } from '@/types'

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [deleteId, setDeleteId] = useState<string | null>(null)

  useEffect(() => {
    fetchProjects()
  }, [])

  async function fetchProjects() {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .order('created_at', { ascending: false })

    if (data) setProjects(data)
    setIsLoading(false)
  }

  async function toggleFeatured(id: string, currentFeatured: boolean) {
    await supabase
      .from('projects')
      .update({ featured: !currentFeatured })
      .eq('id', id)

    fetchProjects()
  }

  async function deleteProject(id: string) {
    setDeleteId(id)
    await supabase.from('projects').delete().eq('id', id)
    setDeleteId(null)
    fetchProjects()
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
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">Projects</h1>
          <p className="text-neutral-500">Manage your portfolio projects</p>
        </div>
        <Button asChild>
          <Link href="/admin/projects/new">
            <Plus className="w-4 h-4" /> Add Project
          </Link>
        </Button>
      </div>

      {projects.length === 0 ? (
        <div className="bg-white rounded-xl border border-neutral-200 p-12 text-center">
          <p className="text-neutral-500 mb-4">No projects yet</p>
          <Button asChild>
            <Link href="/admin/projects/new">
              <Plus className="w-4 h-4" /> Add Your First Project
            </Link>
          </Button>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-neutral-200 overflow-hidden">
          <table className="w-full">
            <thead className="bg-neutral-50 border-b border-neutral-200">
              <tr>
                <th className="text-left text-sm font-medium text-neutral-500 px-6 py-4">Project</th>
                <th className="text-left text-sm font-medium text-neutral-500 px-6 py-4">Location</th>
                <th className="text-left text-sm font-medium text-neutral-500 px-6 py-4">Categories</th>
                <th className="text-center text-sm font-medium text-neutral-500 px-6 py-4">Featured</th>
                <th className="text-right text-sm font-medium text-neutral-500 px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {projects.map((project) => (
                <tr key={project.id} className="hover:bg-neutral-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4">
                      {project.images?.[0] && (
                        <div className="relative w-16 h-12 rounded-lg overflow-hidden bg-neutral-100">
                          <Image
                            src={project.images[0]}
                            alt={project.title}
                            fill
                            className="object-cover"
                          />
                        </div>
                      )}
                      <div>
                        <div className="font-medium text-neutral-900">{project.title}</div>
                        <div className="text-sm text-neutral-500">{project.slug}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-neutral-600">{project.location || '-'}</td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-1">
                      {project.categories?.slice(0, 2).map((cat) => (
                        <span key={cat} className="px-2 py-0.5 bg-neutral-100 text-neutral-600 text-xs rounded">
                          {cat}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button
                      onClick={() => toggleFeatured(project.id, project.featured)}
                      className={`p-2 rounded-lg transition-colors ${
                        project.featured
                          ? 'text-yellow-500 hover:bg-yellow-50'
                          : 'text-neutral-400 hover:bg-neutral-100'
                      }`}
                    >
                      {project.featured ? <Star className="w-5 h-5 fill-current" /> : <StarOff className="w-5 h-5" />}
                    </button>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        href={`/projects/${project.slug}`}
                        target="_blank"
                        className="p-2 text-neutral-400 hover:text-neutral-600 hover:bg-neutral-100 rounded-lg"
                      >
                        <Eye className="w-4 h-4" />
                      </Link>
                      <Link
                        href={`/admin/projects/${project.id}`}
                        className="p-2 text-neutral-400 hover:text-primary-500 hover:bg-primary-50 rounded-lg"
                      >
                        <Pencil className="w-4 h-4" />
                      </Link>
                      <button
                        onClick={() => deleteProject(project.id)}
                        disabled={deleteId === project.id}
                        className="p-2 text-neutral-400 hover:text-error-500 hover:bg-error-50 rounded-lg disabled:opacity-50"
                      >
                        {deleteId === project.id ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <Trash2 className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
