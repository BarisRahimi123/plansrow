import { Metadata } from 'next'
import Link from 'next/link'
import { MapPin, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import CTA from '@/components/sections/cta'
import { LOCATIONS } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Locations | Nationwide 3D Scanning Services',
  description: 'Plansrow provides 3D laser scanning and BIM services nationwide with local teams in California, Texas, Maryland, and Washington. 2-day deployment anywhere in the US.',
  alternates: {
    canonical: 'https://plansrow.com/locations',
  },
}

export default function LocationsPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-20 md:py-28 bg-neutral-900">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Our Locations
            </h1>
            <p className="text-xl text-neutral-300">
              Nationwide coverage with local teams across the US. We can deploy 
              anywhere in the country within 48 hours.
            </p>
          </div>
        </div>
      </section>

      {/* Locations Grid */}
      <section className="section-padding bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {LOCATIONS.map((location) => (
              <Link
                key={location.id}
                href={`/locations/${location.slug}`}
                className="group bg-neutral-50 rounded-2xl p-8 hover:bg-primary-50 transition-colors"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shrink-0 group-hover:bg-primary-100 transition-colors">
                    <MapPin className="w-6 h-6 text-primary-500" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-xl font-semibold text-neutral-900 group-hover:text-primary-500 transition-colors mb-1">
                      {location.city}
                    </h2>
                    <p className="text-neutral-500 mb-3">{location.state}</p>
                    <p className="text-sm text-neutral-600 line-clamp-2">
                      {location.description}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-6 text-sm font-medium text-primary-500">
                  View Details <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Nationwide Coverage */}
      <section className="section-padding bg-neutral-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-h2 text-neutral-900 mb-4">
              Nationwide Coverage
            </h2>
            <p className="text-lg text-neutral-600 mb-8">
              Don't see your city listed? No problem. We can deploy our scanning teams 
              anywhere in the United States within 48 hours. Contact us to discuss your project.
            </p>
            <Button asChild size="lg">
              <Link href="/contact">
                Request Service in Your Area <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <CTA />
    </>
  )
}
