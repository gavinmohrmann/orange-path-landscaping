'use client'

import { useState } from 'react'
import Link from 'next/link'
import { reportConversion, CONV_FORM } from '@/components/GoogleTag'

export default function ContactClient() {
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState(false)
  const [sending, setSending] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError(false)
    setSending(true)
    const form = e.currentTarget
    const data = new FormData(form)
    data.append('_subject', 'New website lead — Orange Path contact form')
    data.append('_template', 'table')
    data.append('_captcha', 'false')
    try {
      // The mail service can be slow. Keep sending in the background (keepalive)
      // and show the thank-you after 2.5 seconds at most instead of making people wait.
      const send = fetch('https://formsubmit.co/ajax/gavin@orangepathlandscaping.com', {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
        keepalive: true,
      }).then((res) => res.ok)
      const ok = await Promise.race([
        send,
        new Promise<boolean>((resolve) => setTimeout(() => resolve(true), 2500)),
      ])
      if (ok) {
        setSubmitted(true)
        reportConversion(CONV_FORM)
      } else {
        setError(true)
      }
    } catch {
      setError(true)
    } finally {
      setSending(false)
    }
  }

  return (
    <>
      {/* Header */}
      <section className="bg-cream pt-40 pb-20">
        <div className="max-w-7xl mx-auto px-6">
          <p className="section-label mb-4">Get in Touch</p>
          <h1 className="font-serif text-green-900 text-5xl md:text-7xl font-normal">Contact</h1>
          <p className="text-stone-500 mt-6 text-lg max-w-md leading-relaxed">
            Ready to talk about your project? We&apos;d love to hear about your space.
          </p>
        </div>
      </section>

      {/* Two CTAs */}
      <section className="bg-green-900 py-14">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="font-serif text-white text-2xl md:text-3xl mb-2">Ready to get started?</p>
          <p className="text-white/60 mb-10">Pick whichever works best for you.</p>
          <div className="grid md:grid-cols-2 gap-6">
            <a
              href="https://calendly.com/gavin-orangepathlandscaping/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-orange-brand hover:bg-orange-500 text-white font-medium px-8 py-5 block transition-colors"
            >
              <span className="block text-lg">Book a Free Phone Consultation</span>
              <span className="block text-white/70 text-sm mt-1">Schedule a free 30-minute call</span>
            </a>
            <a
              href="tel:9493716356"
              className="bg-white/10 hover:bg-white/20 text-white font-medium px-8 py-5 block transition-colors border border-white/20"
            >
              <span className="block text-lg">Call or Text Gavin</span>
              <span className="block text-white/70 text-sm mt-1">(949) 371-6356</span>
            </a>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16">

          {/* Contact info */}
          <div>
            <div className="space-y-10">
              <div>
                <p className="section-label mb-4">Direct Contact</p>
                <div className="space-y-4">
                  <div>
                    <p className="text-stone-400 text-xs tracking-widest uppercase mb-1">Phone</p>
                    <a href="tel:9493716356" className="font-serif text-green-900 text-2xl hover:text-orange-brand transition-colors">
                      (949) 371-6356
                    </a>
                  </div>
                  <div>
                    <p className="text-stone-400 text-xs tracking-widest uppercase mb-1">Email</p>
                    <a href="mailto:gavin@orangepathlandscaping.com" className="text-stone-600 hover:text-green-900 transition-colors">
                      gavin@orangepathlandscaping.com
                    </a>
                  </div>
                </div>
              </div>

              <div>
                <p className="section-label mb-4">Service Area</p>
                <p className="text-stone-600 leading-relaxed">
                  Serving all of Orange County, CA — including Laguna Niguel, Dana Point, San Clemente, Newport Beach, Irvine, Laguna Beach, Mission Viejo, and surrounding communities.
                </p>
              </div>

              <div>
                <p className="section-label mb-4">Credentials</p>
                <div className="space-y-2 text-sm text-stone-600">
                  <p>🎖 Veteran Owned & Operated</p>
                  <p>📋 Licensed: 1146854</p>
                  <p>🌿 Specializing in Native & Drought-Tolerant Design</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div>
            {submitted ? (
              <div className="bg-green-900 text-white p-12 text-center">
                <p className="font-serif text-3xl mb-4">Thank you!</p>
                <p className="text-white/70 leading-relaxed mb-6">
                  We&apos;ve received your message and will be in touch within one business day.
                </p>
                <Link href="/work" className="btn-outline">View Our Work</Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs tracking-widest uppercase text-stone-400 mb-2">First Name</label>
                    <input
                      name="firstName"
                      type="text"
                      required
                      className="w-full border border-stone-200 px-4 py-3 text-stone-800 focus:outline-none focus:border-green-900 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs tracking-widest uppercase text-stone-400 mb-2">Last Name</label>
                    <input
                      name="lastName"
                      type="text"
                      required
                      className="w-full border border-stone-200 px-4 py-3 text-stone-800 focus:outline-none focus:border-green-900 transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs tracking-widest uppercase text-stone-400 mb-2">Email</label>
                  <input
                    name="email"
                    type="email"
                    required
                    className="w-full border border-stone-200 px-4 py-3 text-stone-800 focus:outline-none focus:border-green-900 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs tracking-widest uppercase text-stone-400 mb-2">Phone</label>
                  <input
                    name="phone"
                    type="tel"
                    className="w-full border border-stone-200 px-4 py-3 text-stone-800 focus:outline-none focus:border-green-900 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs tracking-widest uppercase text-stone-400 mb-2">City / Neighborhood</label>
                  <input
                    name="location"
                    type="text"
                    className="w-full border border-stone-200 px-4 py-3 text-stone-800 focus:outline-none focus:border-green-900 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs tracking-widest uppercase text-stone-400 mb-2">What are you looking for?</label>
                  <select
                    name="service"
                    className="w-full border border-stone-200 px-4 py-3 text-stone-800 focus:outline-none focus:border-green-900 transition-colors bg-white"
                  >
                    <option value="">Select a service...</option>
                    <option value="Landscape Design">Landscape Design</option>
                    <option value="Design & Build">Design & Build (Full Project)</option>
                    <option value="Hardscapes">Hardscapes / Retaining Walls</option>
                    <option value="Pergola / Deck">Pergola / Deck</option>
                    <option value="Property Care">Property Care / Maintenance</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs tracking-widest uppercase text-stone-400 mb-2">Tell us about your project</label>
                  <textarea
                    name="message"
                    rows={5}
                    className="w-full border border-stone-200 px-4 py-3 text-stone-800 focus:outline-none focus:border-green-900 transition-colors resize-none"
                    placeholder="Describe your space, your goals, your timeline..."
                  />
                </div>
                <button type="submit" disabled={sending} className="btn-primary w-full text-center disabled:opacity-60">
                  {sending ? 'Sending…' : 'Send Message'}
                </button>
                {error && (
                  <p className="text-red-600 text-sm text-center">
                    Something went wrong sending your message — please call or text Gavin directly at (949) 371-6356.
                  </p>
                )}
                <p className="text-stone-400 text-xs text-center">
                  We respond within one business day.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
