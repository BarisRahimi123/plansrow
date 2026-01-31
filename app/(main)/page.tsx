import { Metadata } from 'next'
import { createClient } from '@/lib/supabase/server'
import Hero from '@/components/sections/hero'
import ServicesGrid from '@/components/sections/services-grid'
import Process from '@/components/sections/process'
import Stats from '@/components/sections/stats'
import Industries from '@/components/sections/industries'
import FeaturedProjects from '@/components/sections/featured-projects'
import Testimonials from '@/components/sections/testimonials'
import Guarantees from '@/components/sections/guarantees'
import TechPartners from '@/components/sections/tech-partners'
import FAQ from '@/components/sections/faq'
import CTA from '@/components/sections/cta'
import { generateOfferCatalogSchema } from '@/lib/schemas'

export const metadata: Metadata = {
  title: '3D Laser Scanning & BIM Services | Plansrow',
  description: 'Professional 3D laser scanning, BIM modeling, and as-built documentation services. 2-day deployment nationwide. 24-hour delivery. 2-4mm accuracy guaranteed. Free quotes within 24 hours.',
  alternates: {
    canonical: 'https://plansrow.com',
  },
  openGraph: {
    title: 'Plansrow | 3D Laser Scanning & BIM Services',
    description: 'Professional 3D laser scanning, BIM modeling, and as-built documentation services. 2-day deployment nationwide with 2-4mm accuracy.',
    url: 'https://plansrow.com',
  },
}

async function getFeaturedProjects() {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .eq('featured', true)
      .order('created_at', { ascending: false })
      .limit(6)

    if (error) {
      console.error('Error fetching projects:', error)
      return []
    }

    return data || []
  } catch (error) {
    console.error('Error:', error)
    return []
  }
}

export default async function HomePage() {
  const projects = await getFeaturedProjects()
  const offerCatalogSchema = generateOfferCatalogSchema()

  return (
    <>
      {/* Offer Catalog Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(offerCatalogSchema),
        }}
      />

      {/* Hero Section */}
      <Hero />

      {/* Services Grid */}
      <ServicesGrid />

      {/* Process */}
      <Process />

      {/* Stats Bar */}
      <Stats />

      {/* Industries */}
      <Industries />

      {/* Featured Projects */}
      <FeaturedProjects projects={projects} />

      {/* Testimonials */}
      <Testimonials />

      {/* Why Choose Us / Guarantees */}
      <Guarantees />

      {/* Technology Partners */}
      <TechPartners />

      {/* FAQ */}
      <FAQ />

      {/* CTA */}
      <CTA />
    </>
  )
}
