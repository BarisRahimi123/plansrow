'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { COMPANY, LOCATIONS } from '@/lib/constants'
import { supabase } from '@/lib/supabase/client'

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsSubmitting(true)
    setError(null)

    const formData = new FormData(e.currentTarget)
    const data = {
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      phone: formData.get('phone') as string,
      company: formData.get('company') as string,
      project_type: formData.get('project_type') as string,
      message: formData.get('message') as string,
      source_page: '/contact',
    }

    try {
      const { error: supabaseError } = await supabase
        .from('leads')
        .insert([data])

      if (supabaseError) throw supabaseError

      setIsSuccess(true)
    } catch (err) {
      setError('Something went wrong. Please try again or call us directly.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      {/* Hero */}
      <section className="py-20 md:py-28 bg-neutral-900">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Get Your Free Quote
            </h1>
            <p className="text-xl text-neutral-300">
              Tell us about your project and receive a custom quote within 24 hours.
              No obligation, no pressure.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="section-padding bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Contact Info */}
            <div>
              <h2 className="text-h3 text-neutral-900 mb-8">Get in Touch</h2>

              <div className="space-y-6 mb-12">
                <a
                  href={`tel:${COMPANY.phoneRaw}`}
                  className="flex items-start gap-4 p-4 rounded-xl bg-neutral-50 hover:bg-primary-50 transition-colors group"
                >
                  <div className="w-12 h-12 rounded-lg bg-primary-100 flex items-center justify-center shrink-0 group-hover:bg-primary-200 transition-colors">
                    <Phone className="w-6 h-6 text-primary-500" />
                  </div>
                  <div>
                    <div className="font-semibold text-neutral-900">Phone</div>
                    <div className="text-neutral-600">{COMPANY.phone}</div>
                    <div className="text-sm text-neutral-500 mt-1">Available Mon-Fri, 8am-6pm PST</div>
                  </div>
                </a>

                <a
                  href={`mailto:${COMPANY.email}`}
                  className="flex items-start gap-4 p-4 rounded-xl bg-neutral-50 hover:bg-primary-50 transition-colors group"
                >
                  <div className="w-12 h-12 rounded-lg bg-primary-100 flex items-center justify-center shrink-0 group-hover:bg-primary-200 transition-colors">
                    <Mail className="w-6 h-6 text-primary-500" />
                  </div>
                  <div>
                    <div className="font-semibold text-neutral-900">Email</div>
                    <div className="text-neutral-600">{COMPANY.email}</div>
                    <div className="text-sm text-neutral-500 mt-1">We respond within 24 hours</div>
                  </div>
                </a>

                <div className="flex items-start gap-4 p-4 rounded-xl bg-neutral-50">
                  <div className="w-12 h-12 rounded-lg bg-primary-100 flex items-center justify-center shrink-0">
                    <Clock className="w-6 h-6 text-primary-500" />
                  </div>
                  <div>
                    <div className="font-semibold text-neutral-900">Response Time</div>
                    <div className="text-neutral-600">Quotes within 24 hours</div>
                    <div className="text-sm text-neutral-500 mt-1">2-day deployment nationwide</div>
                  </div>
                </div>
              </div>

              {/* Locations */}
              <h3 className="text-lg font-semibold text-neutral-900 mb-4">Our Locations</h3>
              <div className="grid grid-cols-2 gap-3">
                {LOCATIONS.slice(0, 6).map((location) => (
                  <Link
                    key={location.id}
                    href={`/locations/${location.slug}`}
                    className="flex items-center gap-2 p-3 rounded-lg bg-neutral-50 hover:bg-primary-50 transition-colors text-sm"
                  >
                    <MapPin className="w-4 h-4 text-primary-500" />
                    <span className="text-neutral-700">{location.name}, {location.stateCode}</span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-neutral-50 rounded-2xl p-8 md:p-10">
              {isSuccess ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 mx-auto mb-6 bg-success-50 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-8 h-8 text-success-500" />
                  </div>
                  <h3 className="text-2xl font-bold text-neutral-900 mb-3">Thank You!</h3>
                  <p className="text-neutral-600 mb-6">
                    We've received your request and will get back to you within 24 hours.
                  </p>
                  <Button asChild variant="outline">
                    <Link href="/">Return Home</Link>
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <h3 className="text-xl font-semibold text-neutral-900 mb-6">
                    Request a Quote
                  </h3>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-neutral-700 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        className="input"
                        placeholder="John Smith"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-neutral-700 mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        className="input"
                        placeholder="john@company.com"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-neutral-700 mb-2">
                        Phone
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        className="input"
                        placeholder="(555) 123-4567"
                      />
                    </div>
                    <div>
                      <label htmlFor="company" className="block text-sm font-medium text-neutral-700 mb-2">
                        Company
                      </label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        className="input"
                        placeholder="Company Name"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="project_type" className="block text-sm font-medium text-neutral-700 mb-2">
                      Project Type
                    </label>
                    <select id="project_type" name="project_type" className="input">
                      <option value="">Select a service...</option>
                      <option value="3d-scanning">3D Laser Scanning</option>
                      <option value="bim-modeling">BIM Modeling</option>
                      <option value="as-built">As-Built Documentation</option>
                      <option value="drafting">Drafting Support</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-neutral-700 mb-2">
                      Project Details
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      className="input resize-none"
                      placeholder="Tell us about your project, including location, size, and timeline..."
                    />
                  </div>

                  {error && (
                    <div className="p-4 bg-error-50 text-error-600 rounded-lg text-sm">
                      {error}
                    </div>
                  )}

                  <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        Send Request
                      </>
                    )}
                  </Button>

                  <p className="text-xs text-neutral-500 text-center">
                    By submitting this form, you agree to our{' '}
                    <Link href="/privacy" className="underline hover:text-neutral-700">
                      Privacy Policy
                    </Link>
                    .
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
