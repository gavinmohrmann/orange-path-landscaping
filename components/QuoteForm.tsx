'use client'

import { useState } from 'react'
import { reportConversion, CONV_FORM } from '@/components/GoogleTag'

// Short lead form used on landing pages (maintenance, hardscape). Posts to the same
// FormSubmit inbox as the contact page and fires the Google Ads conversion.
export default function QuoteForm({ subject = 'New website lead — Orange Path', service = '', footnote = 'No contracts. Month to month. We respond within one business day.', buttonLabel = 'Request a Quote', thanks = 'Gavin will call or text you within one business day to set up a quick site walk.', locationHint = "So we can confirm you're in our route area", messageLabel = 'Anything we should know?', messageHint = "Lot size, current gardener, what's bugging you about the yard..." }: { subject?: string; service?: string; footnote?: string; buttonLabel?: string; thanks?: string; locationHint?: string; messageLabel?: string; messageHint?: string }) {
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState(false)
  const [sending, setSending] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError(false)
    setSending(true)
    const data = new FormData(e.currentTarget)
    data.append('_subject', subject)
    data.append('_template', 'table')
    data.append('_captcha', 'false')
    if (service) data.append('service', service)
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

  if (submitted) {
    return (
      <div className="bg-green-900 text-white p-10 text-center">
        <p className="font-serif text-3xl mb-3">Thank you!</p>
        <p className="text-white/70 leading-relaxed">
          {thanks}
        </p>
      </div>
    )
  }

  const input = 'w-full border border-stone-200 px-4 py-3 text-stone-800 focus:outline-none focus:border-green-900 transition-colors'
  const label = 'block text-xs tracking-widest uppercase text-stone-400 mb-2'

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={label}>Name</label>
          <input name="name" type="text" required className={input} />
        </div>
        <div>
          <label className={label}>Phone</label>
          <input name="phone" type="tel" required className={input} />
        </div>
      </div>
      <div>
        <label className={label}>Email</label>
        <input name="email" type="email" className={input} />
      </div>
      <div>
        <label className={label}>Street address or neighborhood</label>
        <input name="location" type="text" required className={input} placeholder={locationHint} />
      </div>
      <div>
        <label className={label}>{messageLabel}</label>
        <textarea name="message" rows={3} className={`${input} resize-none`} placeholder={messageHint} />
      </div>
      <button type="submit" disabled={sending} className="btn-primary w-full text-center disabled:opacity-60">
        {sending ? 'Sending…' : buttonLabel}
      </button>
      {error && (
        <p className="text-red-600 text-sm text-center">
          Something went wrong — please call or text Gavin at (949) 371-6356.
        </p>
      )}
      <p className="text-stone-400 text-xs text-center">{footnote}</p>
    </form>
  )
}
