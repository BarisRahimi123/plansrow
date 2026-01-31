import { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, CheckCircle, Scan, Clock, Target, Shield, FileText } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import CTA from '@/components/sections/cta'
import { generateServiceSchema, generateFAQSchema, generateBreadcrumbSchema } from '@/lib/schemas'
import { SERVICES } from '@/lib/constants'

const service = SERVICES.find(s => s.slug === '3d-laser-scanning')!

export const metadata: Metadata = {
  title: '3D Laser Scanning Services | Point Cloud Capture',
  description: 'Professional 3D laser scanning services with 2-4mm accuracy. Survey-grade Leica scanners. Point cloud delivery in E57, RCP formats. 2-day deployment nationwide.',
  alternates: {
    canonical: 'https://plansrow.com/services/3d-laser-scanning',
  },
  openGraph: {
    title: '3D Laser Scanning Services | Plansrow',
    description: 'Survey-grade LiDAR scanning with 2-4mm accuracy. Point clouds, 360° tours, and more.',
    url: 'https://plansrow.com/services/3d-laser-scanning',
  },
}

const benefits = [
  { icon: Clock, title: '2-Day Deployment', desc: 'We can be on-site anywhere in the US within 48 hours' },
  { icon: Target, title: '2-4mm Accuracy', desc: 'Survey-grade precision with Leica RTC360 scanners' },
  { icon: Shield, title: 'Quality Guaranteed', desc: 'If accuracy isn\'t met, we rescan at no additional cost' },
  { icon: FileText, title: 'Multiple Formats', desc: 'E57, RCP, PTS, and more for software compatibility' },
]

export default function LaserScanningPage() {
  const serviceSchema = generateServiceSchema({
    name: service.title,
    description: service.description,
    slug: service.slug,
  })

  const faqSchema = generateFAQSchema(service.faqs)

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: 'https://plansrow.com' },
    { name: 'Services', url: 'https://plansrow.com/services' },
    { name: '3D Laser Scanning', url: 'https://plansrow.com/services/3d-laser-scanning' },
  ])

  return (
    <>
      {/* Schemas */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      {/* Hero */}
      <section className="relative py-24 md:py-32 bg-neutral-900 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://cdn.prod.website-files.com/666bc51c15e9b1ad0c3a036a/692e695e01c4b2be884ab14a_Advanced-3D-Laser-Scanning.avif"
            alt="3D Laser Scanning"
            fill
            className="object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 to-neutral-900/50" />
        </div>

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-sm text-neutral-400 mb-6">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <span>/</span>
              <Link href="/services/3d-laser-scanning" className="hover:text-white transition-colors">Services</Link>
              <span>/</span>
              <span className="text-white">3D Laser Scanning</span>
            </nav>

            <div className="inline-flex items-center gap-2 bg-primary-500/20 backdrop-blur-sm border border-primary-500/30 px-4 py-2 rounded-full text-primary-300 text-sm font-medium mb-6">
              <Scan className="w-4 h-4" />
              Survey-Grade LiDAR Technology
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              3D Laser Scanning Services
            </h1>

            <p className="text-xl text-neutral-300 mb-8 leading-relaxed">
              {service.description}
            </p>

            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg">
                <Link href="/contact">
                  Get Free Quote <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="bg-white/5 border-white/20 text-white hover:bg-white/10">
                <Link href="/projects">View Our Work</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 bg-white border-b border-neutral-100">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit) => (
              <div key={benefit.title} className="text-center">
                <div className="w-14 h-14 mx-auto mb-4 bg-primary-50 rounded-xl flex items-center justify-center">
                  <benefit.icon className="w-7 h-7 text-primary-500" />
                </div>
                <h3 className="font-semibold text-neutral-900 mb-2">{benefit.title}</h3>
                <p className="text-sm text-neutral-600">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features & Deliverables */}
      <section className="section-padding bg-neutral-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Features */}
            <div>
              <h2 className="text-h3 text-neutral-900 mb-6">What's Included</h2>
              <div className="space-y-4">
                {service.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-success-500 mt-0.5 shrink-0" />
                    <span className="text-neutral-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Deliverables */}
            <div>
              <h2 className="text-h3 text-neutral-900 mb-6">Deliverables</h2>
              <div className="space-y-4">
                {service.deliverables.map((deliverable) => (
                  <div key={deliverable} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-accent-500 mt-0.5 shrink-0" />
                    <span className="text-neutral-700">{deliverable}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-h2 text-neutral-900 text-center mb-12">
              Frequently Asked Questions
            </h2>
            <Accordion type="single" collapsible className="space-y-4">
              {service.faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="bg-neutral-50 rounded-xl px-6 border-none">
                  <AccordionTrigger className="text-left text-neutral-900 hover:text-primary-500 py-5">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-neutral-600 leading-relaxed pb-5">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="section-padding-sm bg-neutral-50">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="text-h3 text-neutral-900 text-center mb-8">Related Services</h2>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {SERVICES.filter(s => s.slug !== '3d-laser-scanning').slice(0, 3).map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="bg-white p-6 rounded-xl border border-neutral-100 hover:shadow-medium hover:-translate-y-1 transition-all group"
              >
                <h3 className="font-semibold text-neutral-900 mb-2 group-hover:text-primary-500 transition-colors">
                  {s.shortTitle}
                </h3>
                <p className="text-sm text-neutral-600 line-clamp-2">{s.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTA />
    </>
  )
}
