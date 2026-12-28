import { MediaFrame } from '@/components/MediaFrame'
import { GOAL_2027, LIGHT_INITIATIVE_URL, PLAY_PILLARS, ZEFFY_DONATE_URL } from '@/lib/siteConfig'
import configPromise from '@payload-config'
import type { Metadata } from 'next'
import Link from 'next/link'
import { getPayload } from 'payload'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Quest Pass Charities — Give a Family a Day to Just Play',
  description:
    'Quest Pass Charities covers the tickets, logistics, and little extras so foster, adoptive, and kinship families can take a break from the stress and build real memories together.',
}

const formattedGoal = `$${GOAL_2027.toLocaleString('en-US')}`

export default async function HomePage() {
  const payload = await getPayload({ config: configPromise })
  const siteMedia = await payload.findGlobal({
    slug: 'site-media',
    depth: 1,
  })
  return (
    <main className="flex-1">
      {/* 1. HERO SECTION */}
      <section className="max-w-7xl mx-auto px-gutter-md md:px-page-x py-section-y">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <div className="flex items-center gap-gutter-sm">
              <span className="font-eyebrow text-eyebrow uppercase text-forest-green">
                Grand Rapids, MI · Est. 2026
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-deep-navy text-balance">
              Give a family a day to just{' '}
              <span className="relative inline-block">
                play.
                <svg
                  className="absolute -bottom-2 left-0 w-full h-3"
                  viewBox="0 0 110 12"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 8 C 22 2, 38 2, 55 7 C 72 12, 88 10, 107 4"
                    stroke="#F5B027"
                    strokeWidth={4.5}
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="font-body text-body-lg text-muted-ink max-w-prose text-pretty">
              Quest Pass Charities covers the tickets, logistics, and little extras so foster,
              adoptive, and kinship families can take a break from the stress and build real
              memories together.
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <a
                href={ZEFFY_DONATE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-gutter-lg py-3 rounded border-2 border-transparent bg-quest-gold hover:bg-quest-gold-hover text-on-quest-gold font-body text-label-lg transition-colors duration-state-change"
              >
                Fund a Day of Play
              </a>

              <Link
                href="/the-quest-pass"
                className="inline-flex items-center justify-center px-gutter-lg py-3 rounded border-2 border-deep-navy bg-transparent hover:bg-deep-navy text-deep-navy hover:text-on-deep-navy font-body text-label-lg transition-colors duration-state-change"
              >
                See Our 2027 Goal
              </Link>
            </div>
          </div>

          {/* 16:9 Stock Photo Frame + Flat Offset Accent Frame */}
          <div className="lg:col-span-6 relative">
            <svg
              className="absolute -top-6 -left-6 w-12 h-10 z-10 hidden sm:block"
              viewBox="0 0 48 40"
              fill="none"
              aria-hidden="true"
            >
              <line
                x1="6"
                y1="6"
                x2="34"
                y2="28"
                stroke="#2A5242"
                strokeWidth={4.5}
                strokeLinecap="round"
              />
              <line
                x1="6"
                y1="17"
                x2="26"
                y2="32"
                stroke="#2A5242"
                strokeWidth={4.5}
                strokeLinecap="round"
              />
              <line
                x1="6"
                y1="28"
                x2="18"
                y2="37"
                stroke="#2A5242"
                strokeWidth={4.5}
                strokeLinecap="round"
              />
            </svg>
            <MediaFrame
              aspect="16/9"
              offsetColor="gold"
              media={siteMedia.heroPhoto}
              alt="Family smiling together on a sunny zoo outing"
              badge="Stock Photo · 16:9"
              badgeClassName="bg-play-blue text-on-play-blue"
              showSparkle
              icon="photo"
              title="Candid family laughing at sunny zoo"
              caption="Natural, warm-lit stock photography — never AI-generated"
              footer="West Michigan · John Ball Zoo Outing"
            />
          </div>
        </div>
      </section>

      {/* 2. MISSION STRIP: PLAY */}
      <section className="max-w-7xl mx-auto px-gutter-md md:px-page-x pb-section-y">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
          <div>
            <span className="font-eyebrow text-eyebrow uppercase text-forest-green">
              What Your Gift Makes Possible
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy mt-1">
              Built Around PLAY
            </h2>
          </div>
          <p className="text-body-md text-muted-ink max-w-md">
            Every Quest Pass removes cost and planning stress across four simple promises.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {PLAY_PILLARS.map((pillar) => (
            <article
              key={pillar.letter}
              className="bg-surface-card border border-border-warm rounded-lg p-gutter-lg flex flex-col gap-gutter-sm h-full"
            >
              <div
                className={`w-10 h-10 rounded flex items-center justify-center font-headline text-headline-md ${pillar.badgeClass}`}
              >
                {pillar.letter}
              </div>
              <h3 className="font-headline text-headline-md text-deep-navy">{pillar.word}</h3>
              <p className="text-body-md text-muted-ink">{pillar.short}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 3. IMPACT BAND (Forest Green #2A5242) */}
      <section className="bg-forest-green text-on-forest-green py-section-y">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-page-x grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <span className="font-eyebrow text-eyebrow uppercase text-quest-gold">
              2027 Community Goal
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-forest-green tabular-nums">
              {formattedGoal} Goal for 2027
            </h2>
            <p className="text-body-lg text-on-forest-green max-w-prose">
              Started in West Michigan, built to grow beyond. Every dollar stays close to the
              families in the community it comes from.
            </p>
          </div>

          <div className="lg:col-span-5 bg-deep-navy text-on-deep-navy rounded-xl p-gutter-xl flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="text-label-lg text-on-deep-navy">44 Total Family Experiences</span>
              <span className="text-label-sm px-3 py-1 rounded-full bg-quest-gold text-on-quest-gold">
                2027 Roadmap
              </span>
            </div>
            <div className="w-full h-3 rounded-full bg-forest-green overflow-hidden">
              <div className="w-1/3 h-full bg-quest-gold rounded-full" />
            </div>
            <div className="grid grid-cols-2 gap-gutter-sm text-body-sm text-on-deep-navy">
              <div>30 Single-Day Passes</div>
              <div>10 Year Memberships</div>
              <div>3 Big Fun Day Trips</div>
              <div>1 Grand Getaway</div>
            </div>
            <Link
              href="/the-quest-pass"
              className="inline-flex items-center justify-center px-gutter-lg py-2.5 rounded bg-quest-gold hover:bg-quest-gold-hover text-on-quest-gold font-body text-label-lg transition-colors duration-state-change"
            >
              Explore Pass Tiers
            </Link>
          </div>
        </div>
      </section>

      {/* 4. GAMING & STREAMER PARTNERSHIPS (Play Blue #38B6FF) */}
      <section className="bg-play-blue text-on-play-blue py-section-y">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-page-x grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <span className="font-eyebrow text-eyebrow uppercase text-deep-navy">
                Gamers &amp; Creators For Good
              </span>
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M12 2 Q12 10 20 10 Q12 10 12 18 Q12 10 4 10 Q12 10 12 2 Z"
                  fill="#F5B027"
                  stroke="#1C2A3A"
                  strokeWidth={2}
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-deep-navy">
              Stream for PLAY.
            </h2>
            <p className="text-body-lg text-deep-navy max-w-prose">
              We partner with gamers, creators, and communities to turn charity streams and gaming
              events into real-world Quest Passes for families.
            </p>
            <div className="pt-gutter-xs">
              <Link
                href="/gaming-events"
                className="inline-flex items-center justify-center px-gutter-lg py-3 rounded bg-deep-navy hover:bg-forest-green text-on-deep-navy font-body text-label-lg transition-colors duration-state-change"
              >
                Host a Charity Stream
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <MediaFrame
              aspect="4/3"
              badge="Stock Photo · 4:3"
              media={siteMedia.gamingPhoto}
              badgeClassName="bg-quest-gold text-on-quest-gold"
              icon="gamepad"
              title="Friendly charity gaming stream"
              caption="Community creators raising passes together"
              footer="$125 raised = 1 Single-Day Pass unlocked"
            />
          </div>
        </div>
      </section>

      {/* 5. MORE WAYS TO SUPPORT */}
      <section id="candles" className="max-w-7xl mx-auto px-gutter-md md:px-page-x py-section-y">
        <div className="mb-gutter-xl">
          <span className="font-eyebrow text-eyebrow uppercase text-forest-green">
            Direct Impact
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy mt-1">
            More Ways to Support
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl items-stretch">
          <article className="bg-surface-card border border-border-warm rounded-xl p-gutter-xl flex flex-col justify-between gap-gutter-lg">
            <div className="space-y-gutter-sm">
              <span className="inline-flex px-3 py-1 rounded-full bg-quest-gold text-on-quest-gold text-label-sm">
                Zero Platform Fees
              </span>
              <h3 className="font-headline text-headline-md text-deep-navy">Donate via Zeffy</h3>
              <p className="text-body-md text-muted-ink">
                Every cent of your gift goes directly toward zoo tickets, museum memberships, and
                stress-free family days out—Zeffy charges zero processing fees.
              </p>
            </div>
            <footer>
              <a
                href={ZEFFY_DONATE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-gutter-lg py-3 rounded bg-quest-gold hover:bg-quest-gold-hover text-on-quest-gold font-body text-label-lg transition-colors duration-state-change"
              >
                Give on Zeffy
              </a>
            </footer>
          </article>

          <article className="bg-surface-card border border-border-warm rounded-xl p-gutter-xl flex flex-col justify-between gap-gutter-lg">
            <div className="space-y-gutter-sm">
              <span className="inline-flex px-3 py-1 rounded-full bg-forest-green text-on-forest-green text-label-sm">
                Pickup &amp; Wholesale
              </span>
              <h3 className="font-headline text-headline-md text-deep-navy">Quest Pass Candles</h3>
              <p className="text-body-md text-muted-ink">
                Hand-poured soy candles in recycled jars, available for local Grand Rapids pickup
                and community wholesale—funding local passes with every pour.
              </p>
            </div>
            <footer className="flex flex-col items-start gap-gutter-md">
              <a
                href={ZEFFY_DONATE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-gutter-lg py-3 rounded bg-forest-green hover:bg-forest-green-hover text-on-forest-green font-body text-label-lg transition-colors duration-state-change"
              >
                Shop &amp; Wholesale
              </a>
              <a
                href={LIGHT_INITIATIVE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-body-sm text-muted-ink hover:text-deep-navy underline underline-offset-4"
              >
                Want to pour candles with your team? Visit The Light Initiative.
              </a>
            </footer>
          </article>
        </div>
      </section>
    </main>
  )
}
