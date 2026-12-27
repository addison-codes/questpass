import { Logo } from '@/components/Logo/Logo'
import {
  CONTACT_EMAIL,
  LIGHT_INITIATIVE_URL,
  LOCATION_LABEL,
  NAV_LINKS,
  ZEFFY_DONATE_URL,
} from '@/lib/siteConfig'
import Link from 'next/link'
import React from 'react'

export async function Footer() {
  return (
    <footer className="mt-auto bg-deep-navy text-on-deep-navy py-section-y">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-x flex flex-col gap-gutter-xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-start">
          <div className="md:col-span-5 space-y-gutter-md">
            <Link href="/" aria-label="Quest Pass Charities Home" className="inline-flex">
              <Logo variant="dark" />
            </Link>
            <p className="text-body-sm text-on-deep-navy max-w-sm">
              Funding stress-free days of PLAY for foster, adoptive, and kinship families in West
              Michigan and beyond.
            </p>
          </div>

          <nav
            className="md:col-span-4 flex flex-wrap gap-x-gutter-xl gap-y-gutter-sm text-body-sm"
            aria-label="Footer Navigation"
          >
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="hover:text-quest-gold transition-colors duration-state-change"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={LIGHT_INITIATIVE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-on-deep-navy/80 hover:text-quest-gold transition-colors duration-state-change"
            >
              The Light Initiative
            </a>
            <a
              href={ZEFFY_DONATE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-quest-gold font-bold hover:underline"
            >
              Donate
            </a>
          </nav>

          <div className="md:col-span-3 space-y-gutter-xs text-body-sm">
            <div className="font-bold text-quest-gold">Contact</div>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="block hover:text-quest-gold transition-colors duration-state-change"
            >
              {CONTACT_EMAIL}
            </a>
            <div>{LOCATION_LABEL}</div>
          </div>
        </div>

        <div className="border-t border-forest-green pt-gutter-lg flex flex-wrap items-center justify-between gap-gutter-md text-label-sm">
          <span>© 2026 Quest Pass Charities. All rights reserved.</span>
          <span>Built around PLAY · Providing · Leisure · Adventure · Yesses</span>
        </div>
      </div>
    </footer>
  )
}
