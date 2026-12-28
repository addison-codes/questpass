import { MediaFrame } from '@/components/MediaFrame'
import { PLAY_PILLARS } from '@/lib/siteConfig'
import type { Metadata } from 'next'
import { getPayload } from 'payload'
import configPromise from '@payload-config'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Meet Addison and Alix Wanlass and learn why Quest Pass Charities is built around PLAY for foster, adoptive, and kinship families.',
}

export default async function AboutPage() {
  const payload = await getPayload({ config: configPromise })
  const siteMedia = await payload.findGlobal({
    slug: 'site-media',
    depth: 1,
  })
  return (
    <main className="flex-1">
      {/* FOUNDERS STORY */}
      <section className="max-w-7xl mx-auto px-gutter-md md:px-page-x py-section-y">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-5 relative">
            <div className="max-w-md mx-auto">
              <MediaFrame
                aspect="1/1"
                offsetColor="blue"
                media={siteMedia.aboutPhoto}
                badge="Stock / Founder Photo · 1:1"
                badgeClassName="bg-forest-green text-on-forest-green"
                title="Addison & Alix Wanlass"
                caption="Co-Founders · Grand Rapids, Michigan"
                footer="Est. 2026"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-gutter-md">
            <span className="font-eyebrow text-eyebrow uppercase text-forest-green">
              Our Story · Grand Rapids, MI
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-deep-navy text-balance">
              Started by foster parents who know how much a simple day out matters.
            </h1>
            <p className="text-body-lg text-muted-ink max-w-prose">
              Addison and Alix Wanlass founded Quest Pass Charities in Grand Rapids in 2026. Shaped
              by Alix&apos;s own background in foster care and their journey becoming foster
              parents, they saw firsthand how hard newly placed foster, adoptive, and kinship (FAK)
              homes work to help kids feel safe and connected.
            </p>
            <p className="text-body-md text-muted-ink max-w-prose">
              Between appointments, court dates, and daily routines, bonding needs space to breathe.
              Starting in West Michigan, we keep every dollar close to the community it comes
              from—built to grow beyond as more neighbors and creators join in.
            </p>
          </div>
        </div>
      </section>

      {/* EXPANDED PLAY BREAKDOWN */}
      <section className="max-w-7xl mx-auto px-gutter-md md:px-page-x pb-section-y">
        <div className="mb-gutter-xl">
          <span className="font-eyebrow text-eyebrow uppercase text-forest-green">
            Our Framework
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy mt-1">
            Why PLAY Changes Everything
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
          {PLAY_PILLARS.map((pillar) => (
            <article
              key={pillar.letter}
              className="bg-surface-card border border-border-warm rounded-lg p-gutter-xl space-y-gutter-sm"
            >
              <span
                className={`inline-flex px-3 py-1 rounded-full text-label-sm ${pillar.badgeClass}`}
              >
                {pillar.letter} — {pillar.word}
              </span>
              <h3 className="font-headline text-headline-md text-deep-navy">
                {pillar.expandedTitle}
              </h3>
              <p className="text-body-md text-muted-ink">{pillar.expanded}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}
