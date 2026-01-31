'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Scan, Building2, FileText, PenTool, ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

const services = [
  {
    icon: Scan,
    title: '3D Laser Scanning',
    description: 'Survey-grade LiDAR capture with 2-4mm accuracy. Point clouds delivered in E57, RCP, and PTS formats.',
    href: '/services/3d-laser-scanning',
    features: ['Leica RTC360 scanners', '360° HDR photography', 'Same-day processing'],
    color: 'primary',
  },
  {
    icon: Building2,
    title: 'BIM Modeling',
    description: 'LOD 200-400 Revit models from scan data. Clash detection ready with IFC and Navisworks exports.',
    href: '/services/bim-modeling',
    features: ['LOD 200-400 models', 'MEP/Structural/Arch', 'Custom families'],
    color: 'accent',
  },
  {
    icon: FileText,
    title: 'As-Built Documentation',
    description: 'Precision 2D CAD drawings including floor plans, elevations, sections, and RCPs.',
    href: '/services/as-built-documentation',
    features: ['Floor plans & elevations', 'AutoCAD delivery', 'Your standards'],
    color: 'primary',
  },
  {
    icon: PenTool,
    title: 'Drafting Support',
    description: 'Scale your production capacity with our 24-hour turnaround CAD and Revit support.',
    href: '/services/drafting-support',
    features: ['24-hour turnaround', 'Your templates', 'Zero overhead'],
    color: 'accent',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

export default function ServicesGrid() {
  return (
    <section className="section-padding bg-neutral-50">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-h2 text-neutral-900 mb-4">
            Comprehensive Documentation Services
          </h2>
          <p className="text-lg text-neutral-600">
            From field capture to final deliverables, we provide end-to-end reality capture 
            and BIM services for the AEC industry.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-6 lg:gap-8"
        >
          {services.map((service) => (
            <motion.div key={service.title} variants={itemVariants}>
              <Link
                href={service.href}
                className="group block bg-white rounded-2xl p-8 border border-neutral-100 shadow-soft hover:shadow-large hover:-translate-y-1 transition-all duration-300"
              >
                <div className="flex items-start gap-6">
                  <div
                    className={cn(
                      'w-14 h-14 rounded-xl flex items-center justify-center shrink-0 transition-colors',
                      service.color === 'primary'
                        ? 'bg-primary-50 group-hover:bg-primary-100'
                        : 'bg-accent-50 group-hover:bg-accent-100'
                    )}
                  >
                    <service.icon
                      className={cn(
                        'w-7 h-7',
                        service.color === 'primary'
                          ? 'text-primary-500'
                          : 'text-accent-500'
                      )}
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-neutral-900 mb-2 group-hover:text-primary-500 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-neutral-600 mb-4 leading-relaxed">
                      {service.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {service.features.map((feature) => (
                        <span
                          key={feature}
                          className="text-xs font-medium px-3 py-1 rounded-full bg-neutral-100 text-neutral-600"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary-500 group-hover:gap-3 transition-all">
                      Learn More <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
