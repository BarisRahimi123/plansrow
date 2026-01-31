import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, MapPin, Award, Users, Target, Heart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import CTA from '@/components/sections/cta'
import TechPartners from '@/components/sections/tech-partners'
import { STATS, LOCATIONS, COMPANY } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'About Us | Our Story',
  description: 'Learn about Plansrow - 15+ years of experience in 3D laser scanning and BIM services. 30+ team members serving clients nationwide.',
  alternates: {
    canonical: 'https://plansrow.com/about',
  },
}

const values = [
  {
    icon: Target,
    title: 'Precision',
    description: 'We deliver 2-4mm accuracy on every project. Our survey-grade equipment and rigorous quality checks ensure reliable results.',
  },
  {
    icon: Users,
    title: 'Partnership',
    description: 'We work as an extension of your team, understanding your workflows and delivering exactly what you need.',
  },
  {
    icon: Award,
    title: 'Excellence',
    description: '15+ years of experience have taught us that excellence is in the details. Every deliverable is quality-checked.',
  },
  {
    icon: Heart,
    title: 'Service',
    description: "We're responsive, reliable, and committed to your success. 24-hour quotes, 2-day deployment, and ongoing support.",
  },
]

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-20 md:py-28 bg-neutral-900">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              About Plansrow
            </h1>
            <p className="text-xl text-neutral-300">
              We're a team of 30+ scanning technicians, BIM modelers, and CAD drafters 
              dedicated to providing accurate documentation for the AEC industry.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-primary-500">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <div className="text-4xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-primary-100">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="section-padding bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <h2 className="text-h2 text-neutral-900 mb-6">Our Story</h2>
              <div className="space-y-4 text-neutral-600 leading-relaxed">
                <p>
                  Founded in {COMPANY.foundedYear}, Plansrow began with a simple mission: provide architects, 
                  engineers, and contractors with accurate documentation they can trust.
                </p>
                <p>
                  Over 15+ years, we've grown from a small team to a nationwide operation 
                  with 30+ professionals and coverage across all 50 states. We've scanned 
                  over 3 million square feet of commercial, industrial, and residential space.
                </p>
                <p>
                  Today, we combine survey-grade Leica scanning equipment with expert 
                  BIM modelers and CAD drafters to deliver end-to-end documentation services. 
                  From initial scan to final Revit model, we handle it all.
                </p>
              </div>
              <div className="mt-8">
                <Button asChild>
                  <Link href="/contact">Work With Us <ArrowRight className="w-4 h-4" /></Link>
                </Button>
              </div>
            </div>
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
              <Image
                src="https://cdn.prod.website-files.com/666bc51c15e9b1ad0c3a036a/692e695e01c4b2be884ab14a_Advanced-3D-Laser-Scanning.avif"
                alt="Plansrow team scanning"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-neutral-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-h2 text-neutral-900 mb-4">Our Values</h2>
            <p className="text-lg text-neutral-600">
              The principles that guide everything we do.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value) => (
              <div key={value.title} className="bg-white rounded-2xl p-8 text-center">
                <div className="w-14 h-14 mx-auto mb-6 bg-primary-50 rounded-xl flex items-center justify-center">
                  <value.icon className="w-7 h-7 text-primary-500" />
                </div>
                <h3 className="text-xl font-semibold text-neutral-900 mb-3">{value.title}</h3>
                <p className="text-neutral-600 text-sm leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Locations */}
      <section className="section-padding bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-h2 text-neutral-900 mb-4">Our Locations</h2>
            <p className="text-lg text-neutral-600">
              Nationwide coverage with local teams across the US.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {LOCATIONS.map((location) => (
              <Link
                key={location.id}
                href={`/locations/${location.slug}`}
                className="flex items-center gap-3 p-4 rounded-xl bg-neutral-50 hover:bg-primary-50 transition-colors group"
              >
                <MapPin className="w-5 h-5 text-primary-500" />
                <div>
                  <div className="font-medium text-neutral-900 group-hover:text-primary-500 transition-colors">
                    {location.city}
                  </div>
                  <div className="text-sm text-neutral-500">{location.state}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Partners */}
      <TechPartners />

      {/* CTA */}
      <CTA />
    </>
  )
}
