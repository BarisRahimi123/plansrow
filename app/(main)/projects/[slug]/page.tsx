import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowLeft, MapPin, Building2, CheckCircle } from 'lucide-react'
import { createClient } from '@/lib/supabase/server'
import { Button } from '@/components/ui/button'
import CTA from '@/components/sections/cta'
import type { Project } from '@/types'

interface ProjectPageProps {
  params: Promise<{ slug: string }>
}

async function getProject(slug: string): Promise<Project | null> {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .eq('slug', slug)
      .single()

    if (error || !data) return null
    return data
  } catch {
    return null
  }
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params
  const project = await getProject(slug)
  
  if (!project) {
    return { title: 'Project Not Found' }
  }

  return {
    title: `${project.title} | Projects`,
    description: project.description || `${project.title} - 3D laser scanning and BIM modeling project by Plansrow.`,
    alternates: {
      canonical: `https://plansrow.com/projects/${slug}`,
    },
  }
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params
  const project = await getProject(slug)

  if (!project) {
    notFound()
  }

  return (
    <>
      {/* Hero */}
      <section className="relative py-24 md:py-32 bg-neutral-900 overflow-hidden">
        {project.images?.[0] && (
          <div className="absolute inset-0 z-0">
            <Image
              src={project.images[0]}
              alt={project.title}
              fill
              className="object-cover opacity-30"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 to-neutral-900/50" />
          </div>
        )}

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-neutral-400 hover:text-white transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Projects
          </Link>

          <div className="max-w-3xl">
            {project.categories?.[0] && (
              <span className="inline-block px-4 py-1.5 bg-primary-500/20 text-primary-300 text-sm font-medium rounded-full mb-4">
                {project.categories[0]}
              </span>
            )}

            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              {project.title}
            </h1>

            {project.location && (
              <div className="flex items-center gap-2 text-neutral-300">
                <MapPin className="w-5 h-5" />
                {project.location}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-12">
              {/* Description */}
              {project.description && (
                <div>
                  <h2 className="text-h3 text-neutral-900 mb-4">Overview</h2>
                  <p className="text-neutral-600 leading-relaxed">{project.description}</p>
                </div>
              )}

              {/* Challenge */}
              {project.challenge && (
                <div>
                  <h2 className="text-h3 text-neutral-900 mb-4">The Challenge</h2>
                  <p className="text-neutral-600 leading-relaxed">{project.challenge}</p>
                </div>
              )}

              {/* Solution */}
              {project.solution && (
                <div>
                  <h2 className="text-h3 text-neutral-900 mb-4">Our Solution</h2>
                  <p className="text-neutral-600 leading-relaxed">{project.solution}</p>
                </div>
              )}

              {/* Outcome */}
              {project.outcome && (
                <div>
                  <h2 className="text-h3 text-neutral-900 mb-4">The Outcome</h2>
                  <p className="text-neutral-600 leading-relaxed">{project.outcome}</p>
                </div>
              )}

              {/* Images Gallery */}
              {project.images && project.images.length > 1 && (
                <div>
                  <h2 className="text-h3 text-neutral-900 mb-6">Project Gallery</h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    {project.images.map((image, index) => (
                      <div key={index} className="relative aspect-[4/3] rounded-xl overflow-hidden">
                        <Image
                          src={image}
                          alt={`${project.title} - Image ${index + 1}`}
                          fill
                          className="object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-neutral-50 rounded-2xl p-8 sticky top-24">
                <h3 className="font-semibold text-neutral-900 mb-6">Project Details</h3>
                
                <div className="space-y-4">
                  {project.client && (
                    <div>
                      <div className="text-sm text-neutral-500 mb-1">Client</div>
                      <div className="font-medium text-neutral-900">{project.client}</div>
                    </div>
                  )}
                  
                  {project.location && (
                    <div>
                      <div className="text-sm text-neutral-500 mb-1">Location</div>
                      <div className="font-medium text-neutral-900">{project.location}</div>
                    </div>
                  )}

                  {project.categories && project.categories.length > 0 && (
                    <div>
                      <div className="text-sm text-neutral-500 mb-2">Services</div>
                      <div className="flex flex-wrap gap-2">
                        {project.categories.map((cat) => (
                          <span
                            key={cat}
                            className="px-3 py-1 bg-white border border-neutral-200 rounded-full text-sm text-neutral-700"
                          >
                            {cat}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="border-t border-neutral-200 mt-6 pt-6">
                  <Button asChild className="w-full">
                    <Link href="/contact">Start Your Project</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </>
  )
}
