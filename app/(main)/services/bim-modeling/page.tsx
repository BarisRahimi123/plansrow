import { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, CheckCircle, Building2, Layers, Box, FileCode } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import CTA from '@/components/sections/cta'
import { generateServiceSchema, generateFAQSchema, generateBreadcrumbSchema } from '@/lib/schemas'
import { SERVICES } from '@/lib/constants'

const service = SERVICES.find(s => s.slug === 'bim-modeling')!

export const metadata: Metadata = {
  title: 'BIM Modeling Services | Scan to BIM | Revit Models',
  description: 'Professional scan to BIM services. LOD 200-400 Revit models from point cloud data. Architectural, structural, and MEP modeling. Clash detection ready.',
  alternates: {
    canonical: 'https://plansrow.com/services/bim-modeling',
  },
}

const benefits = [
  { icon: Layers, title: 'LOD 200-400', desc: 'Models at the level of detail your project requires' },
  { icon: Box, title: 'All Disciplines', desc: 'Architectural, structural, and MEP modeling' },
  { icon: Building2, title: 'Clash Detection', desc: 'Models ready for coordination in Navisworks' },
  { icon: FileCode, title: 'Multiple Formats', desc: 'Native Revit, IFC, and Navisworks exports' },
]

export default function BIMModelingPage() {
  const serviceSchema = generateServiceSchema({ name: service.title, description: service.description, slug: service.slug })
  const faqSchema = generateFAQSchema(service.faqs)
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: 'https://plansrow.com' },
    { name: 'Services', url: 'https://plansrow.com/services' },
    { name: 'BIM Modeling', url: 'https://plansrow.com/services/bim-modeling' },
  ])

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      {/* Hero */}
      <section className="relative py-24 md:py-32 bg-neutral-900 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://cdn.prod.website-files.com/666bc51c15e9b1ad0c3a036a/693ae83e809f6effb23eb8a5_3D%20Laser%20Scan.webp"
            alt="BIM Modeling"
            fill
            className="object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 to-neutral-900/50" />
        </div>

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <nav className="flex items-center gap-2 text-sm text-neutral-400 mb-6">
              <Link href="/" className="hover:text-white">Home</Link>
              <span>/</span>
              <span className="text-white">BIM Modeling</span>
            </nav>

            <div className="inline-flex items-center gap-2 bg-accent-500/20 backdrop-blur-sm border border-accent-500/30 px-4 py-2 rounded-full text-accent-300 text-sm font-medium mb-6">
              <Building2 className="w-4 h-4" />
              Scan to BIM Services
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              BIM Modeling Services
            </h1>

            <p className="text-xl text-neutral-300 mb-8 leading-relaxed">
              {service.description}
            </p>

            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg">
                <Link href="/contact">Get Free Quote <ArrowRight className="w-5 h-5" /></Link>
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
                <div className="w-14 h-14 mx-auto mb-4 bg-accent-50 rounded-xl flex items-center justify-center">
                  <benefit.icon className="w-7 h-7 text-accent-500" />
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
            <h2 className="text-h2 text-neutral-900 text-center mb-12">Frequently Asked Questions</h2>
            <Accordion type="single" collapsible className="space-y-4">
              {service.faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="bg-neutral-50 rounded-xl px-6 border-none">
                  <AccordionTrigger className="text-left text-neutral-900 hover:text-primary-500 py-5">{faq.question}</AccordionTrigger>
                  <AccordionContent className="text-neutral-600 leading-relaxed pb-5">{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      <CTA />
    </>
  )
}
