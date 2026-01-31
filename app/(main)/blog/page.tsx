import { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { createClient } from '@/lib/supabase/server'
import CTA from '@/components/sections/cta'
import { formatDate } from '@/lib/utils'
import type { BlogPost } from '@/types'

export const metadata: Metadata = {
  title: 'Blog | Industry Insights & Updates',
  description: 'Stay updated with the latest in 3D laser scanning, BIM modeling, and construction technology. Tips, guides, and industry news from Plansrow.',
  alternates: {
    canonical: 'https://plansrow.com/blog',
  },
}

async function getBlogPosts(): Promise<BlogPost[]> {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('blogs')
      .select('*')
      .eq('published', true)
      .order('published_at', { ascending: false })

    if (error) {
      console.error('Error fetching blog posts:', error)
      return []
    }

    return data || []
  } catch (error) {
    console.error('Error:', error)
    return []
  }
}

export default async function BlogPage() {
  const posts = await getBlogPosts()

  return (
    <>
      {/* Hero */}
      <section className="py-20 md:py-28 bg-neutral-900">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Blog
            </h1>
            <p className="text-xl text-neutral-300">
              Industry insights, technical guides, and updates from the world 
              of 3D scanning and BIM.
            </p>
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="section-padding bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          {posts.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-neutral-500 text-lg mb-4">No blog posts yet.</p>
              <p className="text-neutral-400">Check back soon for industry insights and updates.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post) => (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="group block"
                >
                  <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-neutral-100 mb-4">
                    {post.featured_image ? (
                      <Image
                        src={post.featured_image}
                        alt={post.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full bg-neutral-200 flex items-center justify-center">
                        <span className="text-neutral-400">No image</span>
                      </div>
                    )}
                  </div>
                  <div>
                    {post.categories?.[0] && (
                      <span className="text-sm text-primary-500 font-medium mb-2 block">
                        {post.categories[0]}
                      </span>
                    )}
                    <h2 className="text-xl font-semibold text-neutral-900 group-hover:text-primary-500 transition-colors mb-2">
                      {post.title}
                    </h2>
                    {post.excerpt && (
                      <p className="text-neutral-600 text-sm line-clamp-2 mb-3">
                        {post.excerpt}
                      </p>
                    )}
                    {post.published_at && (
                      <p className="text-neutral-400 text-sm">
                        {formatDate(post.published_at)}
                      </p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <CTA />
    </>
  )
}
