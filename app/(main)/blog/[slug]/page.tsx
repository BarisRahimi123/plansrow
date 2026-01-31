import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowLeft, Calendar, User, Clock } from 'lucide-react'
import { createClient } from '@/lib/supabase/server'
import CTA from '@/components/sections/cta'
import { formatDate, getReadingTime } from '@/lib/utils'
import { generateArticleSchema, generateBreadcrumbSchema } from '@/lib/schemas'
import type { BlogPost } from '@/types'

interface BlogPostPageProps {
  params: Promise<{ slug: string }>
}

async function getBlogPost(slug: string): Promise<BlogPost | null> {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('blogs')
      .select('*')
      .eq('slug', slug)
      .eq('published', true)
      .single()

    if (error || !data) return null
    return data
  } catch {
    return null
  }
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = await getBlogPost(slug)

  if (!post) {
    return { title: 'Post Not Found' }
  }

  return {
    title: post.title,
    description: post.excerpt || `${post.title} - Read on the Plansrow blog.`,
    alternates: {
      canonical: `https://plansrow.com/blog/${slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt || undefined,
      type: 'article',
      publishedTime: post.published_at || undefined,
      images: post.featured_image ? [post.featured_image] : undefined,
    },
  }
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params
  const post = await getBlogPost(slug)

  if (!post) {
    notFound()
  }

  const articleSchema = generateArticleSchema({
    title: post.title,
    description: post.excerpt || '',
    url: `https://plansrow.com/blog/${slug}`,
    image: post.featured_image || '',
    datePublished: post.published_at || post.created_at,
    dateModified: post.updated_at,
    author: post.author || 'Plansrow Team',
  })

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: 'https://plansrow.com' },
    { name: 'Blog', url: 'https://plansrow.com/blog' },
    { name: post.title, url: `https://plansrow.com/blog/${slug}` },
  ])

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      {/* Hero */}
      <section className="py-16 md:py-24 bg-neutral-900">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-neutral-400 hover:text-white transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Blog
            </Link>

            {post.categories?.[0] && (
              <span className="inline-block px-4 py-1.5 bg-primary-500/20 text-primary-300 text-sm font-medium rounded-full mb-4">
                {post.categories[0]}
              </span>
            )}

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-6 text-neutral-400 text-sm">
              {post.author && (
                <span className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  {post.author}
                </span>
              )}
              {post.published_at && (
                <span className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  {formatDate(post.published_at)}
                </span>
              )}
              {post.content && (
                <span className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  {getReadingTime(post.content)}
                </span>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Image */}
      {post.featured_image && (
        <section className="bg-white">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl mx-auto -mt-8">
              <div className="relative aspect-[16/9] rounded-2xl overflow-hidden shadow-large">
                <Image
                  src={post.featured_image}
                  alt={post.title}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Content */}
      <section className="section-padding bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <article className="max-w-3xl mx-auto">
            {post.content ? (
              <div 
                className="prose prose-lg prose-neutral max-w-none
                  prose-headings:font-bold prose-headings:text-neutral-900
                  prose-p:text-neutral-600 prose-p:leading-relaxed
                  prose-a:text-primary-500 prose-a:no-underline hover:prose-a:underline
                  prose-img:rounded-xl prose-img:shadow-medium
                  prose-blockquote:border-l-primary-500 prose-blockquote:bg-neutral-50 prose-blockquote:py-4 prose-blockquote:px-6 prose-blockquote:rounded-r-xl"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />
            ) : (
              <p className="text-neutral-500">No content available.</p>
            )}
          </article>
        </div>
      </section>

      <CTA />
    </>
  )
}
