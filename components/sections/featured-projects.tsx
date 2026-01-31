import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { Project } from '@/types'

interface FeaturedProjectsProps {
  projects: Project[]
}

export default function FeaturedProjects({ projects }: FeaturedProjectsProps) {
  if (!projects || projects.length === 0) {
    return null
  }

  return (
    <section className="section-padding bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <h2 className="text-h2 text-neutral-900 mb-2">
              Featured Projects
            </h2>
            <p className="text-neutral-600">
              See our work in action across diverse industries.
            </p>
          </div>
          <Button asChild variant="outline" className="hidden md:inline-flex">
            <Link href="/projects">
              View All Projects <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.slice(0, 6).map((project) => (
            <Link
              key={project.id}
              href={`/projects/${project.slug}`}
              className="group relative rounded-2xl overflow-hidden aspect-[4/3] bg-neutral-100"
            >
              {project.images?.[0] && (
                <Image
                  src={project.images[0]}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                {project.categories?.[0] && (
                  <span className="text-sm text-neutral-300 mb-1 block">
                    {project.categories[0]}
                  </span>
                )}
                <h3 className="text-xl font-semibold text-white group-hover:text-primary-300 transition-colors">
                  {project.title}
                </h3>
                {project.location && (
                  <p className="text-sm text-neutral-400 mt-1">
                    {project.location}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>

        {/* Mobile CTA */}
        <div className="mt-8 text-center md:hidden">
          <Button asChild>
            <Link href="/projects">
              View All Projects <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
