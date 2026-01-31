'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Plus, Pencil, Trash2, Eye, Globe, GlobeLock, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { supabase } from '@/lib/supabase/client'
import { formatDateShort } from '@/lib/utils'
import type { BlogPost } from '@/types'

export default function AdminBlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [deleteId, setDeleteId] = useState<string | null>(null)

  useEffect(() => {
    fetchPosts()
  }, [])

  async function fetchPosts() {
    const { data, error } = await supabase
      .from('blogs')
      .select('*')
      .order('created_at', { ascending: false })

    if (data) setPosts(data)
    setIsLoading(false)
  }

  async function togglePublished(id: string, currentPublished: boolean) {
    await supabase
      .from('blogs')
      .update({ 
        published: !currentPublished,
        published_at: !currentPublished ? new Date().toISOString() : null
      })
      .eq('id', id)

    fetchPosts()
  }

  async function deletePost(id: string) {
    setDeleteId(id)
    await supabase.from('blogs').delete().eq('id', id)
    setDeleteId(null)
    fetchPosts()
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
          <h1 className="text-2xl font-bold text-neutral-900">Blog Posts</h1>
          <p className="text-neutral-500">Manage your blog content</p>
        </div>
        <Button asChild>
          <Link href="/admin/blog/new">
            <Plus className="w-4 h-4" /> New Post
          </Link>
        </Button>
      </div>

      {posts.length === 0 ? (
        <div className="bg-white rounded-xl border border-neutral-200 p-12 text-center">
          <p className="text-neutral-500 mb-4">No blog posts yet</p>
          <Button asChild>
            <Link href="/admin/blog/new">
              <Plus className="w-4 h-4" /> Write Your First Post
            </Link>
          </Button>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-neutral-200 overflow-hidden">
          <table className="w-full">
            <thead className="bg-neutral-50 border-b border-neutral-200">
              <tr>
                <th className="text-left text-sm font-medium text-neutral-500 px-6 py-4">Post</th>
                <th className="text-left text-sm font-medium text-neutral-500 px-6 py-4">Author</th>
                <th className="text-left text-sm font-medium text-neutral-500 px-6 py-4">Date</th>
                <th className="text-center text-sm font-medium text-neutral-500 px-6 py-4">Status</th>
                <th className="text-right text-sm font-medium text-neutral-500 px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {posts.map((post) => (
                <tr key={post.id} className="hover:bg-neutral-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4">
                      {post.featured_image && (
                        <div className="relative w-16 h-12 rounded-lg overflow-hidden bg-neutral-100">
                          <Image
                            src={post.featured_image}
                            alt={post.title}
                            fill
                            className="object-cover"
                          />
                        </div>
                      )}
                      <div>
                        <div className="font-medium text-neutral-900">{post.title}</div>
                        <div className="text-sm text-neutral-500 line-clamp-1">{post.excerpt}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-neutral-600">{post.author || '-'}</td>
                  <td className="px-6 py-4 text-neutral-600">
                    {post.published_at ? formatDateShort(post.published_at) : formatDateShort(post.created_at)}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button
                      onClick={() => togglePublished(post.id, post.published)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${
                        post.published
                          ? 'bg-success-50 text-success-600'
                          : 'bg-neutral-100 text-neutral-500'
                      }`}
                    >
                      {post.published ? <Globe className="w-3 h-3" /> : <GlobeLock className="w-3 h-3" />}
                      {post.published ? 'Published' : 'Draft'}
                    </button>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      {post.published && (
                        <Link
                          href={`/blog/${post.slug}`}
                          target="_blank"
                          className="p-2 text-neutral-400 hover:text-neutral-600 hover:bg-neutral-100 rounded-lg"
                        >
                          <Eye className="w-4 h-4" />
                        </Link>
                      )}
                      <Link
                        href={`/admin/blog/${post.id}`}
                        className="p-2 text-neutral-400 hover:text-primary-500 hover:bg-primary-50 rounded-lg"
                      >
                        <Pencil className="w-4 h-4" />
                      </Link>
                      <button
                        onClick={() => deletePost(post.id)}
                        disabled={deleteId === post.id}
                        className="p-2 text-neutral-400 hover:text-error-500 hover:bg-error-50 rounded-lg disabled:opacity-50"
                      >
                        {deleteId === post.id ? (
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
