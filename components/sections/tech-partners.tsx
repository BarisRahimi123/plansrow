'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { TECH_PARTNERS } from '@/lib/constants'

export default function TechPartners() {
  return (
    <section className="py-12 bg-white border-y border-neutral-100">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-neutral-500 text-sm font-medium uppercase tracking-wider mb-8"
        >
          Powered By Industry Leaders
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center items-center gap-12 md:gap-16"
        >
          {TECH_PARTNERS.map((partner) => (
            <Image
              key={partner.id}
              src={partner.logo}
              alt={partner.name}
              width={120}
              height={40}
              className="h-8 md:h-10 w-auto grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
            />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
