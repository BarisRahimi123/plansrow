import { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, CheckCircle, Scan, Building2, FileText, Clock, Target, Shield } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import CTA from '@/components/sections/cta'
import { generateFAQSchema, generateBreadcrumbSchema, generateWebPageSchema } from '@/lib/schemas'

export const metadata: Metadata = {
  title: 'What is 3D Laser Scanning? Complete Guide for 2024',
  description: 'Learn everything about 3D laser scanning technology, how it works, applications in construction and architecture, costs, accuracy levels, and how to choose a provider.',
  alternates: {
    canonical: 'https://plansrow.com/resources/what-is-3d-laser-scanning',
  },
  openGraph: {
    title: 'What is 3D Laser Scanning? Complete Guide',
    description: 'Everything you need to know about 3D laser scanning for construction, architecture, and engineering projects.',
    type: 'article',
  },
}

const faqs = [
  {
    question: 'What is 3D laser scanning?',
    answer: '3D laser scanning (also called LiDAR scanning or reality capture) is a non-contact, non-destructive technology that digitally captures the shape of physical objects using a line of laser light. It creates precise digital 3D representations called "point clouds" containing millions of data points that accurately map surfaces of buildings, structures, and objects.',
  },
  {
    question: 'How does 3D laser scanning work?',
    answer: 'A 3D laser scanner emits a laser beam that bounces off surfaces and returns to the scanner. By measuring the time it takes for the light to return and the angle of the beam, the scanner calculates the precise 3D coordinates of each point. Modern scanners like the Leica RTC360 capture up to 2 million points per second with 2-4mm accuracy.',
  },
  {
    question: 'What is the difference between LiDAR and laser scanning?',
    answer: 'LiDAR (Light Detection and Ranging) and laser scanning refer to the same technology. LiDAR is the broader term for the technology, while "3D laser scanning" typically refers to its application in surveying, construction, and architecture. Both use laser pulses to measure distances and create 3D point clouds.',
  },
  {
    question: 'How accurate is 3D laser scanning?',
    answer: 'Professional-grade laser scanners achieve 2-4mm accuracy at typical scanning distances (up to 130 meters). This precision is sufficient for architectural documentation, MEP coordination, structural analysis, and most construction applications. Survey-grade accuracy is achievable with proper control points.',
  },
  {
    question: 'What industries use 3D laser scanning?',
    answer: '3D laser scanning is used across construction, architecture, engineering, manufacturing, historic preservation, forensics, entertainment, and facility management. Common applications include as-built documentation, BIM modeling, renovation projects, clash detection, and quality control.',
  },
  {
    question: 'How much does 3D laser scanning cost?',
    answer: 'Costs vary based on project size, complexity, and deliverables required. Small retail spaces typically cost $2,000-5,000, medium commercial buildings $10,000-25,000, and large industrial facilities $25,000-100,000+. BIM modeling adds 50-100% to scanning costs. Request a free quote for accurate pricing.',
  },
  {
    question: 'What deliverables can I get from 3D scanning?',
    answer: 'Common deliverables include: Point cloud files (E57, RCP, PTS), 360° panoramic photographs, 2D CAD drawings (floor plans, elevations, sections), 3D Revit/BIM models (LOD 200-400), Navisworks coordination files, and virtual reality walkthroughs.',
  },
  {
    question: 'How long does a laser scanning project take?',
    answer: 'Scanning typically takes 1-3 days depending on building size. Processing and deliverable creation adds 1-3 weeks for point clouds and CAD drawings, or 2-4 weeks for BIM models. Rush delivery is available for time-sensitive projects.',
  },
]

const benefits = [
  {
    icon: Target,
    title: '2-4mm Accuracy',
    description: 'Survey-grade precision that eliminates measurement errors and reduces field revisits.',
  },
  {
    icon: Clock,
    title: 'Time Savings',
    description: 'Capture entire buildings in hours instead of days or weeks with manual measurement.',
  },
  {
    icon: Shield,
    title: 'Risk Reduction',
    description: 'Identify clashes and conflicts before construction begins, reducing costly change orders.',
  },
  {
    icon: Building2,
    title: 'BIM Ready',
    description: 'Point cloud data integrates directly with Revit, AutoCAD, and other design software.',
  },
]

const applications = [
  'Renovation and retrofit projects',
  'Historic preservation documentation',
  'As-built verification',
  'BIM model creation',
  'Facility management',
  'Clash detection',
  'Quality control/QA',
  'Forensic analysis',
  'Construction progress monitoring',
  'Space planning',
]

export default function WhatIs3DScanningPage() {
  const faqSchema = generateFAQSchema(faqs)
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: 'https://plansrow.com' },
    { name: 'Resources', url: 'https://plansrow.com/resources' },
    { name: 'What is 3D Laser Scanning?', url: 'https://plansrow.com/resources/what-is-3d-laser-scanning' },
  ])
  const webPageSchema = generateWebPageSchema({
    title: 'What is 3D Laser Scanning? Complete Guide',
    description: 'Comprehensive guide to 3D laser scanning technology, applications, costs, and benefits.',
    url: 'https://plansrow.com/resources/what-is-3d-laser-scanning',
  })

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />

      {/* Hero */}
      <section className="py-20 md:py-28 bg-neutral-900">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <nav className="flex items-center justify-center gap-2 text-sm text-neutral-400 mb-6">
              <Link href="/" className="hover:text-white">Home</Link>
              <span>/</span>
              <Link href="/resources" className="hover:text-white">Resources</Link>
              <span>/</span>
              <span className="text-white">What is 3D Laser Scanning?</span>
            </nav>

            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              What is 3D Laser Scanning?
            </h1>
            <p className="text-xl text-neutral-300 mb-8 max-w-3xl mx-auto">
              A comprehensive guide to 3D laser scanning technology, how it works, 
              applications, costs, and how to choose the right provider for your project.
            </p>
            <Button asChild size="lg">
              <Link href="/contact">
                Get a Free Scanning Quote <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Quick Answer */}
      <section className="py-16 bg-primary-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-start gap-4">
              <Scan className="w-8 h-8 text-primary-500 shrink-0 mt-1" />
              <div>
                <h2 className="text-xl font-semibold text-neutral-900 mb-3">Quick Answer</h2>
                <p className="text-neutral-700 leading-relaxed">
                  <strong>3D laser scanning</strong> is a technology that uses laser beams to capture the precise 
                  3D coordinates of physical spaces and objects. It creates highly accurate digital 
                  representations called <strong>point clouds</strong> that can be used to create 
                  <strong> BIM models</strong>, <strong>CAD drawings</strong>, and other documentation for 
                  construction, architecture, and engineering projects. Modern scanners achieve 
                  <strong> 2-4mm accuracy</strong> and can capture millions of measurement points in seconds.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section-padding bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-h2 text-neutral-900 text-center mb-12">
              Key Benefits of 3D Laser Scanning
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              {benefits.map((benefit) => (
                <div key={benefit.title} className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center shrink-0">
                    <benefit.icon className="w-6 h-6 text-primary-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-neutral-900 mb-2">{benefit.title}</h3>
                    <p className="text-neutral-600">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section-padding bg-neutral-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-h2 text-neutral-900 text-center mb-6">
              How Does 3D Laser Scanning Work?
            </h2>
            <div className="prose prose-lg prose-neutral max-w-none">
              <p>
                3D laser scanning works by emitting rapid pulses of laser light and measuring how long 
                it takes for each pulse to return after bouncing off a surface. This is called 
                <strong> Time-of-Flight (ToF)</strong> measurement.
              </p>
              <p>
                Modern terrestrial laser scanners rotate 360° horizontally while sweeping vertically, 
                capturing millions of individual measurement points per second. Each point contains:
              </p>
              <ul>
                <li><strong>X, Y, Z coordinates</strong> - The precise 3D position</li>
                <li><strong>Intensity value</strong> - How reflective the surface is</li>
                <li><strong>RGB color</strong> - From integrated cameras</li>
              </ul>
              <p>
                These millions of points form a <strong>point cloud</strong> - a dense 3D representation 
                of the scanned environment. Multiple scan positions are "registered" together to create 
                a complete model of a building or space.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Applications */}
      <section className="section-padding bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-h2 text-neutral-900 text-center mb-12">
              Common Applications
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {applications.map((app) => (
                <div key={app} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-success-500 shrink-0" />
                  <span className="text-neutral-700">{app}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding bg-neutral-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-h2 text-neutral-900 text-center mb-12">
              Frequently Asked Questions
            </h2>
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="bg-white rounded-xl px-6 border-none shadow-soft">
                  <AccordionTrigger className="text-left text-neutral-900 hover:text-primary-500 py-5 font-medium">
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
      <section className="section-padding-sm bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="text-h3 text-neutral-900 text-center mb-8">Related Services</h2>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <Link href="/services/3d-laser-scanning" className="bg-neutral-50 p-6 rounded-xl hover:bg-primary-50 transition-colors group">
              <Scan className="w-8 h-8 text-primary-500 mb-4" />
              <h3 className="font-semibold text-neutral-900 group-hover:text-primary-500 transition-colors">3D Laser Scanning</h3>
              <p className="text-sm text-neutral-600 mt-2">Professional scanning services with 2-4mm accuracy</p>
            </Link>
            <Link href="/services/bim-modeling" className="bg-neutral-50 p-6 rounded-xl hover:bg-primary-50 transition-colors group">
              <Building2 className="w-8 h-8 text-primary-500 mb-4" />
              <h3 className="font-semibold text-neutral-900 group-hover:text-primary-500 transition-colors">BIM Modeling</h3>
              <p className="text-sm text-neutral-600 mt-2">LOD 200-400 Revit models from scan data</p>
            </Link>
            <Link href="/services/as-built-documentation" className="bg-neutral-50 p-6 rounded-xl hover:bg-primary-50 transition-colors group">
              <FileText className="w-8 h-8 text-primary-500 mb-4" />
              <h3 className="font-semibold text-neutral-900 group-hover:text-primary-500 transition-colors">As-Built Docs</h3>
              <p className="text-sm text-neutral-600 mt-2">Precision 2D CAD drawings from 3D scans</p>
            </Link>
          </div>
        </div>
      </section>

      <CTA />
    </>
  )
}
