import { MediaFrame } from '@/components/MediaFrame'
import { GOAL_2027, PASS_TIERS_2027, ZEFFY_DONATE_URL } from '@/lib/siteConfig'
import clsx from 'clsx'
import type { Metadata } from 'next'
import Link from 'next/link'
import { getPayload } from 'payload'
import configPromise from '@payload-config'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'The Quest Pass',
  description:
    'Explore our 2027 Quest Pass tiers: 30 Single-Day Passes, 10 Year-Long Memberships, 3 Big Fun Day Trips, and 1 Great Wolf Lodge Getaway.',
}

const formattedGoal = `$${GOAL_2027.toLocaleString('en-US')}`

export default async function TheQuestPassPage() {
  const payload = await getPayload({ config: configPromise })
  const siteMedia = await payload.findGlobal({
    slug: 'site-media',
    depth: 1,
  })
  return (
    <main className="flex-1">
      {/* HERO */}
      <section className="max-w-7xl mx-auto px-gutter-md md:px-page-x py-section-y">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 space-y-gutter-md">
            <span className="font-eyebrow text-eyebrow uppercase text-forest-green">
              The Quest Pass
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-deep-navy text-balance">
              More than a ticket. A day to just be a family.
            </h1>
            <p className="text-body-lg text-muted-ink max-w-prose">
              It started with a big dream—taking a foster or adoptive family on an unforgettable
              trip. Right now, every Quest Pass removes cost and logistics stress so families can
              step out together today.
            </p>
          </div>
          <div className="lg:col-span-5">
            <MediaFrame
              aspect="4/3"
              badge="Stock Photo · 4:3"
              media={siteMedia.questPhoto}
              badgeClassName="bg-quest-gold text-on-quest-gold"
              title="Kids playing at children's museum"
              caption="Tickets, parking, and snacks already handled"
              footer="Zero paperwork for caregivers"
            />
          </div>
        </div>
      </section>

      {/* 2027 PASS TIERS WITH DASHED QUEST ROUTE TRAIL */}
      <section className="max-w-7xl mx-auto px-gutter-md md:px-page-x pb-section-y">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
          <div>
            <span className="font-eyebrow text-eyebrow uppercase text-forest-green">
              2027 Pass Tiers
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy mt-1">
              Four Ways to Unlock Adventure
            </h2>
          </div>
          <svg
            className="w-48 h-8 hidden md:block"
            viewBox="0 0 192 32"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M4 22 C 42 22, 54 8, 96 14 C 134 20, 148 8, 180 12"
              stroke="#1C2A3A"
              strokeWidth={3.5}
              strokeLinecap="round"
              strokeDasharray="6 8"
            />
            <circle cx="182" cy="12" r="5" fill="#F5B027" stroke="#1C2A3A" strokeWidth={2.5} />
          </svg>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {PASS_TIERS_2027.map((tier) => (
            <article
              key={tier.id}
              className={clsx(
                'rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md h-full',
                tier.dark
                  ? 'bg-deep-navy text-on-deep-navy'
                  : 'bg-surface-card border border-border-warm',
              )}
            >
              <div className="space-y-gutter-sm">
                <span
                  className={clsx(
                    'inline-flex px-3 py-1 rounded-full text-label-sm tabular-nums',
                    tier.badgeClass,
                  )}
                >
                  {tier.badge}
                </span>
                <h3
                  className={clsx(
                    'font-headline text-headline-md',
                    tier.dark ? 'text-on-deep-navy' : 'text-deep-navy',
                  )}
                >
                  {tier.title}
                </h3>
                <p
                  className={clsx(
                    'text-body-md',
                    tier.dark ? 'text-on-deep-navy' : 'text-muted-ink',
                  )}
                >
                  {tier.description}
                </p>
              </div>
              <div
                className={clsx(
                  'text-label-sm font-bold',
                  tier.dark ? 'text-quest-gold' : 'text-forest-green',
                )}
              >
                {tier.footer}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* PROGRESS / SPONSOR CTA */}
      <section className="bg-forest-green text-on-forest-green py-section-y">
        <div className="max-w-4xl mx-auto px-gutter-md md:px-page-x text-center space-y-gutter-lg">
          <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-forest-green tabular-nums">
            Help us reach ~{formattedGoal} in 2027.
          </h2>
          <p className="text-body-lg text-on-forest-green max-w-prose mx-auto">
            Sponsor a single afternoon at the zoo or team up with friends to fund a full weekend
            getaway.
          </p>
          <div>
            <a
              href={ZEFFY_DONATE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-gutter-xl py-3.5 rounded bg-quest-gold hover:bg-quest-gold-hover text-on-quest-gold font-body text-label-lg transition-colors duration-state-change"
            >
              Fund a Quest Pass
            </a>
          </div>
        </div>
      </section>

      {/* QUIET FOOTNOTE LINK TO UNLISTED REQUEST PAGE */}
      <section className="max-w-7xl mx-auto px-gutter-md md:px-page-x py-gutter-xl text-center">
        <p className="text-body-sm text-muted-ink">
          Are you a foster, adoptive, or kinship family (or a caseworker/licensing team)?{' '}
          <Link
            href="/request-pass"
            className="text-forest-green font-bold underline underline-offset-4 hover:text-deep-navy"
          >
            Request a Quest Pass here.
          </Link>
        </p>
      </section>
    </main>
  )
}
