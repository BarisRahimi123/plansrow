import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, BookOpen, Calculator, HelpCircle, FileText } from 'lucide-react'
import CTA from '@/components/sections/cta'

export const metadata: Metadata = {
  title: 'Resources | Guides & Information',
  description: 'Learn about 3D laser scanning, BIM modeling, pricing, and best practices. Free guides and resources for architects, engineers, and contractors.',
  alternates: {
    canonical: 'https://plansrow.com/resources',
  },
}

const resources = [
  {
    icon: BookOpen,
    title: 'What is 3D Laser Scanning?',
    description: 'Complete guide to 3D scanning technology, how it works, applications, accuracy levels, and choosing a provider.',
    href: '/resources/what-is-3d-laser-scanning',
    tag: 'Guide',
  },
  {
    icon: Calculator,
    title: 'Pricing Guide',
    description: 'Transparent pricing information for scanning, BIM modeling, and CAD documentation. Understand what affects costs.',
    href: '/resources/pricing-guide',
    tag: 'Pricing',
  },
  {
    icon: HelpCircle,
    title: 'FAQ',
    description: 'Answers to common questions about our services, turnaround times, accuracy, deliverables, and more.',
    href: '/faq',
    tag: 'FAQ',
  },
  {
    icon: FileText,
    title: 'Blog',
    description: 'Industry insights, project highlights, technology updates, and best practices from our team.',
    href: '/blog',
    tag: 'Articles',
  },
]

export default function ResourcesPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-20 md:py-28 bg-neutral-900">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Resources
            </h1>
            <p className="text-xl text-neutral-300">
              Guides, pricing information, and educational content to help you 
              make informed decisions about 3D scanning and BIM services.
            </p>
          </div>
        </div>
      </section>

      {/* Resources Grid */}
      <section className="section-padding bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {resources.map((resource) => (
              <Link
                key={resource.title}
                href={resource.href}
                className="group bg-neutral-50 rounded-2xl p-8 hover:bg-primary-50 transition-colors"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center group-hover:bg-primary-100 transition-colors">
                    <resource.icon className="w-6 h-6 text-primary-500" />
                  </div>
                  <span className="px-3 py-1 bg-white text-neutral-500 text-xs font-medium rounded-full">
                    {resource.tag}
                  </span>
                </div>
                <h2 className="text-xl font-semibold text-neutral-900 mb-2 group-hover:text-primary-500 transition-colors">
                  {resource.title}
                </h2>
                <p className="text-neutral-600 mb-4">{resource.description}</p>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-primary-500">
                  Read More <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  )
}
