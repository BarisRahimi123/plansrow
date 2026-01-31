import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, CheckCircle, HelpCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import CTA from '@/components/sections/cta'
import { generateFAQSchema, generateBreadcrumbSchema } from '@/lib/schemas'

export const metadata: Metadata = {
  title: '3D Laser Scanning Pricing Guide 2024 | Cost Calculator',
  description: 'How much does 3D laser scanning cost? Complete pricing guide for scanning, BIM modeling, and as-built documentation. Get transparent pricing and free quotes.',
  alternates: {
    canonical: 'https://plansrow.com/resources/pricing-guide',
  },
}

const pricingTiers = [
  {
    name: 'Small Projects',
    size: 'Under 10,000 sq ft',
    examples: 'Retail stores, offices, residential units',
    scanning: '$2,000 - $5,000',
    bim: '+$3,000 - $7,000',
    cad: '+$1,500 - $3,000',
    timeline: '1-2 weeks',
  },
  {
    name: 'Medium Projects',
    size: '10,000 - 50,000 sq ft',
    examples: 'Office buildings, schools, healthcare facilities',
    scanning: '$5,000 - $15,000',
    bim: '+$10,000 - $25,000',
    cad: '+$3,000 - $8,000',
    timeline: '2-3 weeks',
  },
  {
    name: 'Large Projects',
    size: '50,000 - 200,000 sq ft',
    examples: 'Hospitals, universities, industrial facilities',
    scanning: '$15,000 - $40,000',
    bim: '+$25,000 - $60,000',
    cad: '+$8,000 - $20,000',
    timeline: '3-5 weeks',
  },
  {
    name: 'Enterprise Projects',
    size: 'Over 200,000 sq ft',
    examples: 'Campuses, manufacturing plants, infrastructure',
    scanning: '$40,000+',
    bim: 'Custom quote',
    cad: 'Custom quote',
    timeline: 'Custom timeline',
  },
]

const factors = [
  {
    title: 'Project Size',
    description: 'Square footage is the primary cost driver. Larger buildings require more scan positions and processing time.',
  },
  {
    title: 'Building Complexity',
    description: 'Complex MEP systems, multiple floors, and intricate architectural details increase modeling time.',
  },
  {
    title: 'Level of Detail (LOD)',
    description: 'LOD 200 costs less than LOD 400. Higher detail means more modeling time and expertise.',
  },
  {
    title: 'Deliverable Types',
    description: 'Point clouds alone cost less than full BIM models. CAD drawings add to the scope.',
  },
  {
    title: 'Timeline Requirements',
    description: 'Rush delivery typically adds 25-50% to standard pricing.',
  },
  {
    title: 'Location & Travel',
    description: 'Projects outside our service areas may include travel costs.',
  },
]

const faqs = [
  {
    question: 'How is 3D laser scanning typically priced?',
    answer: 'Pricing is based on project square footage, complexity, deliverable types (point cloud, BIM, CAD), level of detail required, and timeline. Most providers offer per-square-foot rates or project-based quotes.',
  },
  {
    question: 'What is included in scanning costs vs. BIM costs?',
    answer: 'Scanning costs cover field work, equipment, technician time, and point cloud processing. BIM costs cover the expert modeling work to convert point clouds into intelligent Revit models with accurate geometry and data.',
  },
  {
    question: 'Why does BIM modeling cost more than scanning?',
    answer: 'BIM modeling is a labor-intensive process requiring skilled modelers to interpret point cloud data and build accurate 3D models element by element. A 50,000 sq ft building might take 2-4 weeks of modeling time.',
  },
  {
    question: 'Can I get just a point cloud without BIM?',
    answer: 'Yes, many clients only need registered point clouds for their own modeling teams or for use in design software. This is the most cost-effective option.',
  },
  {
    question: 'Do you offer payment plans or phased deliveries?',
    answer: 'Yes, we can structure projects with milestone payments and phased deliveries. This is common for large projects where you might need certain areas completed first.',
  },
  {
    question: 'What hidden costs should I watch for?',
    answer: 'Reputable providers include all costs in their quotes. Watch for providers who charge extra for: multiple scan positions, registration, file formats, revisions, or data storage.',
  },
]

export default function PricingGuidePage() {
  const faqSchema = generateFAQSchema(faqs)
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: 'https://plansrow.com' },
    { name: 'Resources', url: 'https://plansrow.com/resources' },
    { name: 'Pricing Guide', url: 'https://plansrow.com/resources/pricing-guide' },
  ])

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      {/* Hero */}
      <section className="py-20 md:py-28 bg-neutral-900">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              3D Laser Scanning Pricing Guide
            </h1>
            <p className="text-xl text-neutral-300 mb-8">
              Transparent pricing for scanning, BIM modeling, and as-built documentation. 
              Understand what impacts costs and get a free custom quote.
            </p>
            <Button asChild size="lg">
              <Link href="/contact">
                Get Your Free Quote <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Pricing Table */}
      <section className="section-padding bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-h2 text-neutral-900 text-center mb-4">
              Typical Pricing Ranges
            </h2>
            <p className="text-neutral-600 text-center mb-12 max-w-2xl mx-auto">
              These ranges represent typical project costs. Your actual quote depends on 
              specific project requirements. All prices are estimates.
            </p>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-neutral-200">
                    <th className="text-left py-4 pr-6 font-semibold text-neutral-900">Project Size</th>
                    <th className="text-left py-4 px-4 font-semibold text-neutral-900">3D Scanning</th>
                    <th className="text-left py-4 px-4 font-semibold text-neutral-900">BIM Modeling</th>
                    <th className="text-left py-4 px-4 font-semibold text-neutral-900">CAD Drawings</th>
                    <th className="text-left py-4 pl-4 font-semibold text-neutral-900">Timeline</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100">
                  {pricingTiers.map((tier) => (
                    <tr key={tier.name} className="hover:bg-neutral-50">
                      <td className="py-6 pr-6">
                        <div className="font-semibold text-neutral-900">{tier.name}</div>
                        <div className="text-sm text-neutral-500">{tier.size}</div>
                        <div className="text-xs text-neutral-400 mt-1">{tier.examples}</div>
                      </td>
                      <td className="py-6 px-4 text-neutral-700 font-medium">{tier.scanning}</td>
                      <td className="py-6 px-4 text-neutral-700 font-medium">{tier.bim}</td>
                      <td className="py-6 px-4 text-neutral-700 font-medium">{tier.cad}</td>
                      <td className="py-6 pl-4 text-neutral-600">{tier.timeline}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-8 p-4 bg-primary-50 rounded-xl flex items-start gap-3">
              <HelpCircle className="w-5 h-5 text-primary-500 shrink-0 mt-0.5" />
              <p className="text-sm text-neutral-700">
                <strong>Note:</strong> These are typical ranges for commercial projects. 
                Industrial facilities, historic buildings, and projects with unusual complexity 
                may fall outside these ranges. Contact us for a free, accurate quote.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Factors */}
      <section className="section-padding bg-neutral-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-h2 text-neutral-900 text-center mb-12">
              What Affects Pricing?
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {factors.map((factor) => (
                <div key={factor.title} className="bg-white rounded-xl p-6">
                  <h3 className="font-semibold text-neutral-900 mb-2">{factor.title}</h3>
                  <p className="text-neutral-600 text-sm">{factor.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="section-padding bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-h2 text-neutral-900 text-center mb-12">
              What's Included in Our Quotes
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-semibold text-neutral-900 mb-4">Always Included</h3>
                <div className="space-y-3">
                  {[
                    'All scan positions needed for full coverage',
                    'Registration and alignment',
                    'Basic point cloud cleaning',
                    'Standard file formats (E57, RCP, PTS)',
                    'Quality assurance review',
                    'Online delivery and storage',
                    'Standard revisions',
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-success-500 shrink-0 mt-0.5" />
                      <span className="text-neutral-700">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-neutral-900 mb-4">Add-On Options</h3>
                <div className="space-y-3">
                  {[
                    '360° HDR panoramic photography',
                    'Virtual tour creation',
                    'Custom LOD specifications',
                    'Rush delivery (24-48 hours)',
                    'On-site project management',
                    'Training and handover sessions',
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full border-2 border-neutral-300 shrink-0 mt-0.5" />
                      <span className="text-neutral-700">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding bg-neutral-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-h2 text-neutral-900 text-center mb-12">
              Pricing FAQ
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

      <CTA />
    </>
  )
}
