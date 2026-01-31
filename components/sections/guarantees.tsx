'use client'

import { motion } from 'framer-motion'
import { Clock, Zap, Shield, Award } from 'lucide-react'

const guarantees = [
  {
    icon: Clock,
    title: 'Quote in 24 Hours',
    description: 'Get your custom quote within one business day',
  },
  {
    icon: Zap,
    title: '2-Day Deployment',
    description: 'We can be on-site anywhere in the US in 48 hours',
  },
  {
    icon: Shield,
    title: 'Accuracy Guaranteed',
    description: '2-4mm precision or we rescan at no cost',
  },
  {
    icon: Award,
    title: '15+ Years Experience',
    description: 'Trusted by 40+ clients nationwide',
  },
]

export default function Guarantees() {
  return (
    <section className="section-padding bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-h2 text-neutral-900 mb-4">
            Why Choose Plansrow?
          </h2>
          <p className="text-lg text-neutral-600">
            Industry-leading guarantees backed by 15+ years of experience.
          </p>
        </motion.div>

        {/* Guarantees Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {guarantees.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-neutral-50 rounded-2xl p-8 text-center hover:bg-primary-50 transition-colors group"
            >
              <div className="w-16 h-16 mx-auto mb-6 bg-white rounded-xl flex items-center justify-center shadow-soft group-hover:shadow-medium transition-shadow">
                <item.icon className="w-8 h-8 text-primary-500" />
              </div>
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                {item.title}
              </h3>
              <p className="text-neutral-600 text-sm">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
