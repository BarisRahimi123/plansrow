'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Phone, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { COMPANY } from '@/lib/constants'

export default function CTA() {
  return (
    <section className="py-24 md:py-32 bg-neutral-900 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* Decorative Glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary-500/10 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-accent-500/10 rounded-full blur-[150px]" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-neutral-400 mb-4">
            Get precision documentation with 2-day deployment and 24-hour delivery capability.
          </p>
          
          {/* Trust Signals */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-success-500 mb-10">
            <span className="flex items-center gap-2 text-sm">
              <CheckCircle className="w-4 h-4" />
              Free quotes
            </span>
            <span className="flex items-center gap-2 text-sm">
              <CheckCircle className="w-4 h-4" />
              No obligation
            </span>
            <span className="flex items-center gap-2 text-sm">
              <CheckCircle className="w-4 h-4" />
              Response within 24 hours
            </span>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild size="xl" className="shadow-glow">
              <Link href="/contact">
                Get a Free Quote <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="xl"
              className="bg-transparent border-neutral-700 text-white hover:bg-white/10 hover:border-neutral-600"
            >
              <a href={`tel:${COMPANY.phoneRaw}`}>
                <Phone className="w-5 h-5" />
                {COMPANY.phone}
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
