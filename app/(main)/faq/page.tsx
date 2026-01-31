import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import CTA from '@/components/sections/cta'
import { generateFAQSchema } from '@/lib/schemas'

export const metadata: Metadata = {
  title: 'Frequently Asked Questions | 3D Scanning & BIM',
  description: 'Get answers to common questions about 3D laser scanning, BIM modeling, pricing, accuracy, turnaround times, and more.',
  alternates: {
    canonical: 'https://plansrow.com/faq',
  },
}

const faqCategories = [
  {
    title: '3D Laser Scanning',
    faqs: [
      {
        question: 'What is 3D laser scanning?',
        answer: '3D laser scanning uses LiDAR technology to capture millions of precise measurements of buildings and spaces. It creates "point clouds" - detailed digital representations with 2-4mm accuracy that can be used for BIM modeling, CAD drawings, and design.',
      },
      {
        question: 'How accurate is laser scanning?',
        answer: 'Our Leica RTC360 scanners achieve 2-4mm accuracy at typical scanning distances. This precision is suitable for architectural, structural, and MEP documentation. Survey-grade control can be added for even higher accuracy requirements.',
      },
      {
        question: 'How long does scanning take?',
        answer: 'Most commercial buildings can be scanned in 1-3 days depending on size and complexity. We can scan approximately 20,000-50,000 square feet per day. Point cloud processing typically takes an additional 2-5 days.',
      },
      {
        question: 'What equipment do you use?',
        answer: 'We use survey-grade Leica RTC360 scanners - industry-leading equipment that captures up to 2 million points per second with built-in HDR cameras for colorized point clouds.',
      },
    ],
  },
  {
    title: 'BIM Modeling',
    faqs: [
      {
        question: 'What LOD levels do you offer?',
        answer: 'We offer LOD 200, 300, and 400 modeling. LOD 200 is suitable for space planning, LOD 300 for design development with accurate geometry, and LOD 400 for fabrication-level detail. We recommend discussing your specific needs.',
      },
      {
        question: 'What software formats do you deliver?',
        answer: 'We deliver native Revit (.rvt) files as standard. We can also provide IFC exports, Navisworks (.nwc) files, and other formats based on your needs. All models are created using current Revit versions.',
      },
      {
        question: 'How long does BIM modeling take?',
        answer: 'Typical turnaround is 2-4 weeks depending on building size and LOD requirements. A 50,000 square foot building at LOD 300 typically takes 3 weeks. Rush delivery is available for urgent projects.',
      },
      {
        question: 'Can you model specific systems only?',
        answer: 'Yes, we can model specific disciplines (architectural, structural, MEP) or even specific systems (ductwork only, piping only, etc.). This allows you to optimize costs for your specific project needs.',
      },
    ],
  },
  {
    title: 'Pricing & Process',
    faqs: [
      {
        question: 'How much does 3D scanning cost?',
        answer: 'Pricing varies by project size and deliverables. Small retail spaces typically cost $2,000-5,000, medium commercial buildings $10,000-25,000, and large facilities $25,000+. BIM modeling adds 50-100% to scanning costs. Contact us for a free quote.',
      },
      {
        question: 'What is included in your quotes?',
        answer: 'Our quotes include all scanning, registration, basic processing, standard file formats, and quality review. There are no hidden fees for scan positions, registration, or standard revisions.',
      },
      {
        question: 'How fast can you start a project?',
        answer: 'We can deploy scanning teams anywhere in the US within 48 hours. For scheduled projects, we typically begin within 1-2 weeks of contract signing.',
      },
      {
        question: 'Do you offer rush delivery?',
        answer: 'Yes, we offer rush delivery for time-sensitive projects. Rush typically adds 25-50% to standard pricing. Contact us to discuss your timeline requirements.',
      },
    ],
  },
  {
    title: 'Coverage & Support',
    faqs: [
      {
        question: 'What areas do you serve?',
        answer: 'We provide nationwide coverage with local teams in California (LA, SF, San Diego, Fresno), Texas (Austin), Washington (Seattle), and Maryland (Baltimore). We can deploy anywhere in the US within 48 hours.',
      },
      {
        question: 'Do you work on weekends or nights?',
        answer: 'Yes, we can accommodate off-hours scanning for occupied buildings, retail spaces, or facilities that cannot shut down during business hours. This is scheduled on a project-by-project basis.',
      },
      {
        question: 'What support do you provide after delivery?',
        answer: 'We provide ongoing support including answering questions about deliverables, minor revisions, and technical assistance. Our team is available to help you get the most value from your scan data.',
      },
      {
        question: 'Can you work with our existing team?',
        answer: 'Absolutely. We frequently collaborate with in-house BIM teams, providing point clouds for internal modeling, or augmenting capacity during busy periods. We can adapt to your workflows.',
      },
    ],
  },
]

export default function FAQPage() {
  // Flatten all FAQs for schema
  const allFaqs = faqCategories.flatMap((cat) => cat.faqs)
  const faqSchema = generateFAQSchema(allFaqs)

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* Hero */}
      <section className="py-20 md:py-28 bg-neutral-900">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Frequently Asked Questions
            </h1>
            <p className="text-xl text-neutral-300">
              Find answers to common questions about our 3D scanning, BIM modeling, 
              and documentation services.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Sections */}
      <section className="section-padding bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto space-y-12">
            {faqCategories.map((category) => (
              <div key={category.title}>
                <h2 className="text-h3 text-neutral-900 mb-6">{category.title}</h2>
                <Accordion type="single" collapsible className="space-y-4">
                  {category.faqs.map((faq, index) => (
                    <AccordionItem
                      key={index}
                      value={`${category.title}-${index}`}
                      className="bg-neutral-50 rounded-xl px-6 border-none"
                    >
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
            ))}
          </div>
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="section-padding bg-neutral-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <div className="w-16 h-16 mx-auto mb-6 bg-primary-100 rounded-2xl flex items-center justify-center">
              <MessageCircle className="w-8 h-8 text-primary-500" />
            </div>
            <h2 className="text-h3 text-neutral-900 mb-4">
              Still Have Questions?
            </h2>
            <p className="text-neutral-600 mb-8">
              Can't find the answer you're looking for? Our team is happy to help. 
              Get in touch and we'll respond within 24 hours.
            </p>
            <Button asChild size="lg">
              <Link href="/contact">
                Contact Us <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <CTA />
    </>
  )
}
