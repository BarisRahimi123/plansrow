'use client'

import { motion } from 'framer-motion'
import { MessageSquare, Scan, Settings, Package, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

const steps = [
  {
    step: '01',
    icon: MessageSquare,
    title: 'Consultation',
    description: 'Discuss your project requirements, timeline, and deliverables. Receive a custom quote within 24 hours.',
  },
  {
    step: '02',
    icon: Scan,
    title: 'Scanning',
    description: 'Our certified technicians deploy Leica RTC360 scanners to capture your space with 2-4mm accuracy.',
  },
  {
    step: '03',
    icon: Settings,
    title: 'Processing',
    description: 'Point cloud data is registered, cleaned, and transformed into your requested deliverables.',
  },
  {
    step: '04',
    icon: Package,
    title: 'Delivery',
    description: 'Receive quality-checked files with documentation. We provide ongoing support for any questions.',
  },
]

export default function Process() {
  return (
    <section className="section-padding bg-white overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-h2 text-neutral-900 mb-4">
            Our Proven 4-Step Process
          </h2>
          <p className="text-lg text-neutral-600">
            From initial consultation to final delivery, we ensure quality and precision at every step.
          </p>
        </motion.div>

        {/* Process Steps */}
        <div className="relative">
          {/* Connection Line - Desktop */}
          <div className="hidden lg:block absolute top-20 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-primary-200 via-primary-300 to-primary-200" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {steps.map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative text-center lg:text-left"
              >
                {/* Step Number Circle */}
                <div className="relative z-10 w-16 h-16 mx-auto lg:mx-0 mb-6 bg-primary-500 rounded-full flex items-center justify-center shadow-glow">
                  <item.icon className="w-7 h-7 text-white" />
                </div>

                {/* Step Number */}
                <div className="text-xs font-bold text-primary-500 uppercase tracking-wider mb-2">
                  Step {item.step}
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold text-neutral-900 mb-3">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-neutral-600 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <Button asChild size="lg">
            <Link href="/contact">
              Start Your Project <ArrowRight className="w-5 h-5" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
