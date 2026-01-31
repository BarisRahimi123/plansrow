'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Menu, 
  X, 
  Phone, 
  ChevronDown, 
  Scan, 
  Building2, 
  FileText, 
  PenTool,
  MapPin,
  ArrowRight
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { NAV_SERVICES, NAV_LOCATIONS, NAV_MAIN, COMPANY } from '@/lib/constants'

const serviceIcons: Record<string, React.ElementType> = {
  '3D Laser Scanning': Scan,
  'BIM Modeling': Building2,
  'As-Built Documentation': FileText,
  'Drafting Support': PenTool,
}

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false)
  }, [pathname])

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-white/95 backdrop-blur-lg shadow-soft'
          : 'bg-white'
      )}
    >
      <nav className="container mx-auto flex items-center justify-between h-20 px-4 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="h-10 w-10 bg-primary-500 rounded-xl flex items-center justify-center group-hover:bg-primary-600 transition-colors">
            <span className="text-white font-bold text-xl">P</span>
          </div>
          <span className="text-xl font-bold text-neutral-900">Plansrow</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-1">
          {/* Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown('services')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button
              className={cn(
                'flex items-center gap-1 px-4 py-2 text-sm font-medium rounded-lg transition-colors',
                pathname.startsWith('/services')
                  ? 'text-primary-500'
                  : 'text-neutral-700 hover:text-neutral-900 hover:bg-neutral-50'
              )}
            >
              Services <ChevronDown className="w-4 h-4" />
            </button>

            <AnimatePresence>
              {activeDropdown === 'services' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.15 }}
                  className="absolute top-full left-0 pt-2"
                >
                  <div className="bg-white rounded-2xl shadow-large border border-neutral-100 p-4 min-w-[380px]">
                    <div className="grid gap-1">
                      {NAV_SERVICES.map((item) => {
                        const Icon = serviceIcons[item.name] || Scan
                        return (
                          <Link
                            key={item.name}
                            href={item.href}
                            className="flex items-start gap-4 p-3 rounded-xl hover:bg-neutral-50 transition-colors group"
                          >
                            <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center shrink-0 group-hover:bg-primary-100 transition-colors">
                              <Icon className="w-5 h-5 text-primary-500" />
                            </div>
                            <div>
                              <div className="font-medium text-neutral-900 group-hover:text-primary-500 transition-colors">
                                {item.name}
                              </div>
                              <div className="text-sm text-neutral-500 mt-0.5">
                                {item.description}
                              </div>
                            </div>
                          </Link>
                        )
                      })}
                    </div>
                    <div className="border-t border-neutral-100 mt-3 pt-3">
                      <Link
                        href="/contact"
                        className="flex items-center justify-center gap-2 w-full p-3 text-sm font-medium text-primary-500 hover:bg-primary-50 rounded-lg transition-colors"
                      >
                        Get a Free Quote <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Locations Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown('locations')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button
              className={cn(
                'flex items-center gap-1 px-4 py-2 text-sm font-medium rounded-lg transition-colors',
                pathname.startsWith('/locations')
                  ? 'text-primary-500'
                  : 'text-neutral-700 hover:text-neutral-900 hover:bg-neutral-50'
              )}
            >
              Locations <ChevronDown className="w-4 h-4" />
            </button>

            <AnimatePresence>
              {activeDropdown === 'locations' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.15 }}
                  className="absolute top-full left-0 pt-2"
                >
                  <div className="bg-white rounded-2xl shadow-large border border-neutral-100 p-2 min-w-[220px]">
                    {NAV_LOCATIONS.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-neutral-700 hover:bg-neutral-50 hover:text-primary-500 transition-colors"
                      >
                        <MapPin className="w-4 h-4 text-neutral-400" />
                        {item.name}
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Main Nav Items */}
          {NAV_MAIN.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'px-4 py-2 text-sm font-medium rounded-lg transition-colors',
                pathname === item.href
                  ? 'text-primary-500'
                  : 'text-neutral-700 hover:text-neutral-900 hover:bg-neutral-50'
              )}
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            href={`tel:${COMPANY.phoneRaw}`}
            className="flex items-center gap-2 text-neutral-600 hover:text-neutral-900 transition-colors"
          >
            <Phone className="w-4 h-4" />
            <span className="text-sm font-medium">{COMPANY.phone}</span>
          </a>
          <Button asChild>
            <Link href="/contact">Get Free Quote</Link>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden p-2 rounded-lg hover:bg-neutral-100 transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
        >
          {mobileMenuOpen ? (
            <X className="w-6 h-6 text-neutral-900" />
          ) : (
            <Menu className="w-6 h-6 text-neutral-900" />
          )}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-white border-t border-neutral-100 overflow-hidden"
          >
            <div className="container mx-auto px-4 py-6 space-y-6">
              {/* Services */}
              <div>
                <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-3">
                  Services
                </p>
                <div className="space-y-1">
                  {NAV_SERVICES.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className="block py-2.5 text-neutral-700 font-medium hover:text-primary-500 transition-colors"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Locations */}
              <div>
                <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-3">
                  Locations
                </p>
                <div className="grid grid-cols-2 gap-1">
                  {NAV_LOCATIONS.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className="py-2.5 text-neutral-700 font-medium hover:text-primary-500 transition-colors"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Main Nav */}
              <div className="border-t border-neutral-100 pt-6">
                <div className="space-y-1">
                  {NAV_MAIN.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className="block py-2.5 text-neutral-700 font-medium hover:text-primary-500 transition-colors"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="border-t border-neutral-100 pt-6 space-y-3">
                <a
                  href={`tel:${COMPANY.phoneRaw}`}
                  className="flex items-center justify-center gap-2 w-full py-3 text-neutral-700 font-medium border border-neutral-200 rounded-lg hover:bg-neutral-50 transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  {COMPANY.phone}
                </a>
                <Button asChild className="w-full" size="lg">
                  <Link href="/contact">Get Free Quote</Link>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
