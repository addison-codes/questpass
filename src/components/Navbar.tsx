'use client'

import { Logo } from '@/components/Logo/Logo'
import { NAV_LINKS, ZEFFY_DONATE_URL } from '@/lib/siteConfig'
import clsx from 'clsx'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useState } from 'react'

export const Navbar: React.FC = () => {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)

  const getActiveUnderline = (href: string) => {
    if (href === '/gaming-events') return 'decoration-play-blue'
    return 'decoration-quest-gold'
  }

  return (
    <header className="bg-surface-card border-b border-border-warm">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-x py-gutter-md flex items-center justify-between gap-gutter-lg">
        <Link href="/" aria-label="Quest Pass Charities Home" onClick={() => setMobileOpen(false)}>
          <Logo variant="light" />
        </Link>

        {/* Desktop nav (NO "For Families" link) */}
        <nav className="hidden md:flex items-center gap-gutter-xl" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href !== '/#candles' &&
              (pathname === item.href || pathname?.startsWith(`${item.href}/`))

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={clsx(
                  'font-body text-label-lg transition-colors duration-state-change',
                  isActive
                    ? `text-forest-green underline decoration-2 underline-offset-8 ${getActiveUnderline(item.href)}`
                    : 'text-deep-navy hover:text-forest-green',
                )}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <a
            href={ZEFFY_DONATE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-gutter-lg py-2.5 rounded bg-quest-gold hover:bg-quest-gold-hover text-on-quest-gold font-body text-label-lg transition-colors duration-state-change shrink-0"
          >
            Donate
          </a>

          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center p-2 rounded border border-border-warm text-deep-navy hover:bg-warm-cream transition-colors duration-state-change"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((open) => !open)}
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              {mobileOpen ? (
                <>
                  <line x1="6" y1="6" x2="18" y2="18" />
                  <line x1="18" y1="6" x2="6" y2="18" />
                </>
              ) : (
                <>
                  <line x1="4" y1="7" x2="20" y2="7" />
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <line x1="4" y1="17" x2="20" y2="17" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          className="md:hidden border-t border-border-warm bg-surface-card px-gutter-md py-gutter-md flex flex-col gap-gutter-sm"
          aria-label="Mobile Navigation"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="font-body text-label-lg text-deep-navy hover:text-forest-green py-1.5"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  )
}
