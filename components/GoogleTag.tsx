'use client'

import Script from 'next/script'
import { useEffect } from 'react'

// Google Ads tag + conversion events.
// Account: AW-18410284862 (Orange Path Landscaping)
export const GADS_ID = 'AW-18410284862'
export const CONV_FORM = 'AW-18410284862/jN9qCJ6VgLAdEL7O2spE' // "Website quote form"
// "Click to call" (AW-18410284862/C-JNCKGVgLAdEL7O2spE) was created as a
// "Calls from website" action, which needs Google's forwarding-number snippet
// and never recorded a plain click event. Replaced 11/28/26 by the two
// click-event actions below.
export const CONV_TAP = 'AW-18410284862/L1R7CNy9scEdEL7O2spE' // "Website phone tap"
export const CONV_CALENDLY = 'AW-18410284862/jLVOCNm9scEdEL7O2spE' // "Calendly click"

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
    dataLayer?: unknown[]
  }
}

export function reportConversion(sendTo: string) {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', 'conversion', { send_to: sendTo })
  }
}

export default function GoogleTag() {
  // Site-wide: a tap on any phone (tel:/sms:) link fires "Website phone tap";
  // a click on any Calendly booking link fires "Calendly click".
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const el = e.target as HTMLElement | null
      if (el?.closest?.('a[href^="tel:"], a[href^="sms:"]')) {
        reportConversion(CONV_TAP)
      } else if (el?.closest?.('a[href*="calendly.com"]')) {
        reportConversion(CONV_CALENDLY)
      }
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GADS_ID}`}
        strategy="afterInteractive"
      />
      <Script id="gads-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GADS_ID}');`}
      </Script>
    </>
  )
}
