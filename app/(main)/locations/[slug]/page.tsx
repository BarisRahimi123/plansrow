import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { MapPin, Phone, CheckCircle, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import CTA from '@/components/sections/cta'
import { LOCATIONS, SERVICES, COMPANY } from '@/lib/constants'
import { generateLocalBusinessSchema, generateBreadcrumbSchema } from '@/lib/schemas'

interface LocationPageProps {
  params: Promise<{ slug: string }>
}

function getLocation(slug: string) {
  return LOCATIONS.find((l) => l.slug === slug)
}

export async function generateMetadata({ params }: LocationPageProps): Promise<Metadata> {
  const { slug } = await params
  const location = getLocation(slug)

  if (!location) {
    return { title: 'Location Not Found' }
  }

  return {
    title: `3D Laser Scanning ${location.city}, ${location.stateCode} | BIM Services`,
    description: `Professional 3D laser scanning and BIM modeling services in ${location.city}, ${location.state}. ${location.description}`,
    alternates: {
      canonical: `https://plansrow.com/locations/${slug}`,
    },
    openGraph: {
      title: `3D Laser Scanning Services in ${location.city}, ${location.stateCode}`,
      description: location.description,
    },
  }
}

export async function generateStaticParams() {
  return LOCATIONS.map((location) => ({
    slug: location.slug,
  }))
}

export default async function LocationPage({ params }: LocationPageProps) {
  const { slug } = await params
  const location = getLocation(slug)

  if (!location) {
    notFound()
  }

  const localBusinessSchema = generateLocalBusinessSchema({
    name: location.name,
    city: location.city,
    state: location.state,
    stateCode: location.stateCode,
    latitude: location.coordinates.latitude,
    longitude: location.coordinates.longitude,
    phone: location.phone,
  })

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: 'https://plansrow.com' },
    { name: 'Locations', url: 'https://plansrow.com/locations' },
    { name: location.city, url: `https://plansrow.com/locations/${slug}` },
  ])

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      {/* Hero */}
      <section className="relative py-24 md:py-32 bg-neutral-900 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <Image
            src="https://cdn.prod.website-files.com/666bc51c15e9b1ad0c3a036a/692e695e01c4b2be884ab14a_Advanced-3D-Laser-Scanning.avif"
            alt={`3D Laser Scanning in ${location.city}`}
            fill
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 to-neutral-900/50 z-0" />

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <nav className="flex items-center gap-2 text-sm text-neutral-400 mb-6">
              <Link href="/" className="hover:text-white">Home</Link>
              <span>/</span>
              <Link href="/locations" className="hover:text-white">Locations</Link>
              <span>/</span>
              <span className="text-white">{location.city}</span>
            </nav>

            <div className="inline-flex items-center gap-2 bg-primary-500/20 border border-primary-500/30 px-4 py-2 rounded-full text-primary-300 text-sm font-medium mb-6">
              <MapPin className="w-4 h-4" />
              {location.state}
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              3D Laser Scanning in {location.city}, {location.stateCode}
            </h1>

            <p className="text-xl text-neutral-300 mb-8 leading-relaxed">
              {location.description}
            </p>

            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg">
                <Link href="/contact">Get Free Quote <ArrowRight className="w-5 h-5" /></Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="bg-white/5 border-white/20 text-white hover:bg-white/10">
                <a href={`tel:${COMPANY.phoneRaw}`}>
                  <Phone className="w-5 h-5" />
                  {location.phone}
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Available */}
      <section className="section-padding bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-h2 text-neutral-900 text-center mb-4">
              Services Available in {location.city}
            </h2>
            <p className="text-lg text-neutral-600 text-center mb-12">
              Full range of 3D scanning and BIM services with 2-day deployment capability.
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              {SERVICES.map((service) => (
                <Link
                  key={service.id}
                  href={`/services/${service.slug}`}
                  className="bg-neutral-50 rounded-xl p-6 hover:bg-primary-50 transition-colors group"
                >
                  <h3 className="text-lg font-semibold text-neutral-900 mb-2 group-hover:text-primary-500 transition-colors">
                    {service.shortTitle}
                  </h3>
                  <p className="text-neutral-600 text-sm">{service.description}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="section-padding bg-neutral-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-h2 text-neutral-900 text-center mb-4">
              Areas We Serve Near {location.city}
            </h2>
            <p className="text-lg text-neutral-600 text-center mb-12">
              We provide services throughout the greater {location.city} area.
            </p>

            <div className="flex flex-wrap justify-center gap-3">
              {location.serviceAreas.map((area) => (
                <span
                  key={area}
                  className="px-5 py-2.5 bg-white border border-neutral-200 rounded-full text-neutral-700 text-sm font-medium"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-h2 text-neutral-900 text-center mb-12">
              Why Choose Plansrow in {location.city}?
            </h2>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                {[
                  'Local team with knowledge of regional building codes',
                  '2-day deployment to any site in the region',
                  'Survey-grade Leica RTC360 equipment',
                  '2-4mm accuracy guaranteed',
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-success-500 mt-0.5 shrink-0" />
                    <span className="text-neutral-700">{item}</span>
                  </div>
                ))}
              </div>
              <div className="space-y-4">
                {[
                  'Free quotes within 24 hours',
                  'Point cloud, BIM, and CAD deliverables',
                  '15+ years of industry experience',
                  'Ongoing support after delivery',
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-success-500 mt-0.5 shrink-0" />
                    <span className="text-neutral-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Other Locations */}
      <section className="section-padding-sm bg-neutral-50">
        <div className="container mx-auto px-4 lg:px-8">
          <h3 className="text-lg font-semibold text-neutral-900 text-center mb-6">
            Other Locations We Serve
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {LOCATIONS.filter((l) => l.slug !== slug).map((loc) => (
              <Link
                key={loc.id}
                href={`/locations/${loc.slug}`}
                className="px-4 py-2 bg-white border border-neutral-200 rounded-lg text-neutral-700 hover:border-primary-300 hover:text-primary-600 transition-colors text-sm"
              >
                {loc.city}, {loc.stateCode}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  )
}
