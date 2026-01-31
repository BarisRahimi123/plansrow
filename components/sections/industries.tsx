'use client'

import { motion } from 'framer-motion'
import { INDUSTRIES } from '@/lib/constants'

export default function Industries() {
  return (
    <section className="section-padding-sm bg-neutral-50">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="text-h3 text-neutral-900 mb-3">
            Industries We Serve
          </h2>
          <p className="text-neutral-600">
            Trusted across 14+ sectors nationwide
          </p>
        </motion.div>

        {/* Industry Tags */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto"
        >
          {INDUSTRIES.map((industry) => (
            <span
              key={industry.id}
              className="px-5 py-2.5 bg-white border border-neutral-200 rounded-full text-neutral-700 text-sm font-medium hover:border-primary-300 hover:text-primary-600 transition-colors cursor-default"
            >
              {industry.name}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
