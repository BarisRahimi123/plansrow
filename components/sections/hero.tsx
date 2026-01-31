'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowRight, Play, CheckCircle, Scan } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { STATS, CLIENTS } from '@/lib/constants'

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center bg-neutral-950 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://cdn.prod.website-files.com/666bc51c15e9b1ad0c3a036a/692e695e01c4b2be884ab14a_Advanced-3D-Laser-Scanning.avif"
          alt="3D Laser Scanning Technology"
          fill
          className="object-cover opacity-30"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-neutral-950/80 to-neutral-950/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent" />
      </div>

      {/* Grid Pattern Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="container mx-auto px-4 lg:px-8 relative z-10 py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Badge variant="success" className="gap-2 py-1.5 px-4">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success-500 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-success-500" />
                </span>
                Available for 48-Hour Deployment Nationwide
              </Badge>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-[1.1] tracking-tight"
            >
              Laser-Accurate{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-accent-400">
                As-Builts
              </span>
              <br />
              <span className="text-neutral-400">Delivered Fast.</span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-lg md:text-xl text-neutral-400 max-w-xl leading-relaxed"
            >
              Stop relying on outdated plans. We deploy survey-grade LiDAR scanners to create 
              millimeter-accurate <strong className="text-white">BIM models</strong> and{' '}
              <strong className="text-white">CAD drawings</strong> for architects & engineers.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button asChild size="xl" className="shadow-glow">
                <Link href="/contact">
                  Get Instant Quote <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="xl" className="bg-white/5 border-white/20 text-white hover:bg-white/10">
                <Link href="/projects">
                  <Play className="w-5 h-5" /> View Our Work
                </Link>
              </Button>
            </motion.div>

            {/* Trust Signals */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-neutral-400"
            >
              <span className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-success-500" />
                Free quotes in 24 hours
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-success-500" />
                2-4mm accuracy guaranteed
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-success-500" />
                15+ years experience
              </span>
            </motion.div>

            {/* Stats Bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="pt-8 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-6"
            >
              {STATS.map((stat, index) => (
                <div key={stat.label}>
                  <div className="text-2xl md:text-3xl font-bold text-white mb-1">
                    {stat.value}
                  </div>
                  <div className="text-xs text-neutral-500 uppercase tracking-wider">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Visual */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="relative hidden lg:block"
          >
            <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-neutral-900/50 backdrop-blur">
              <Image
                src="https://cdn.prod.website-files.com/666bd530474dbd6324d8d20c/693c7fd52b95a426b840aacd_pOINT-CLOUDS-ORLOFF.avif"
                alt="Point cloud 3D scan visualization"
                width={800}
                height={600}
                className="w-full h-auto"
                priority
              />

              {/* Floating Card - Scan Progress */}
              <div className="absolute top-6 right-6 bg-neutral-950/90 backdrop-blur-md border border-white/10 p-4 rounded-xl shadow-xl max-w-[200px]">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-2 h-2 rounded-full bg-accent-500 animate-pulse" />
                  <span className="text-xs font-mono text-white">LIVE CAPTURE</span>
                </div>
                <div className="space-y-2">
                  <div className="h-1.5 w-full bg-neutral-800 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-primary-500 to-accent-500 w-[75%] animate-pulse" />
                  </div>
                  <div className="flex justify-between text-[10px] text-neutral-400 font-mono">
                    <span>Points: 45M</span>
                    <span>LOD: 350</span>
                  </div>
                </div>
              </div>

              {/* Hardware Badges */}
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-neutral-950 to-transparent p-6 flex flex-wrap gap-3">
                <div className="flex items-center gap-2 bg-neutral-900/80 border border-white/10 px-3 py-1.5 rounded-lg text-xs text-neutral-300">
                  <Scan className="w-4 h-4 text-primary-400" />
                  <span className="font-semibold text-white">Leica</span> RTC360
                </div>
                <div className="flex items-center gap-2 bg-neutral-900/80 border border-white/10 px-3 py-1.5 rounded-lg text-xs text-neutral-300">
                  <span className="font-semibold text-white">Revit</span> BIM Ready
                </div>
                <div className="flex items-center gap-2 bg-neutral-900/80 border border-white/10 px-3 py-1.5 rounded-lg text-xs text-neutral-300">
                  <span className="font-semibold text-white">2-4mm</span> Accuracy
                </div>
              </div>
            </div>

            {/* Decorative Glows */}
            <div className="absolute -top-20 -right-20 w-[400px] h-[400px] bg-primary-500/20 rounded-full blur-[100px] -z-10" />
            <div className="absolute -bottom-20 -left-20 w-[400px] h-[400px] bg-accent-500/10 rounded-full blur-[100px] -z-10" />
          </motion.div>
        </div>
      </div>

      {/* Client Logos Marquee */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-neutral-950 to-transparent pt-12 pb-8">
        <div className="container mx-auto px-4">
          <p className="text-xs text-neutral-500 uppercase tracking-wider text-center mb-6">
            Trusted by Industry Leaders
          </p>
          <div className="flex items-center justify-center gap-8 md:gap-12 flex-wrap opacity-60">
            {CLIENTS.slice(0, 6).map((client) => (
              <Image
                key={client.id}
                src={client.logo}
                alt={client.name}
                width={120}
                height={40}
                className="h-6 md:h-8 w-auto grayscale hover:grayscale-0 transition-all duration-300"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
