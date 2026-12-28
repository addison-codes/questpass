import { MediaFrame } from '@/components/MediaFrame'
import { CONTACT_EMAIL, STREAM_MILESTONES } from '@/lib/siteConfig'
import type { Metadata } from 'next'
import { getPayload } from 'payload'
import configPromise from '@payload-config'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Gaming & Events',
  description:
    'Turn game night into a real-world quest. Partner with Quest Pass Charities for charity streams, tournaments, and community game nights.',
}

export default async function GamingEventsPage() {
  const payload = await getPayload({ config: configPromise })
  const siteMedia = await payload.findGlobal({
    slug: 'site-media',
    depth: 1,
  })
  return (
    <main className="flex-1">
      {/* GAMING HERO (Play Blue Accent) */}
      <section className="bg-play-blue text-on-play-blue py-section-y">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-page-x grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 space-y-gutter-md">
            <span className="font-eyebrow text-eyebrow uppercase text-deep-navy">
              Streamers &amp; Community Events
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-deep-navy text-balance">
              Turn game night into a real-world quest.
            </h1>
            <p className="text-body-lg text-deep-navy max-w-prose">
              Whether you stream to 20 friends or host a local tabletop tournament, every milestone
              directly unlocks real Quest Passes for foster, adoptive, and kinship families.
            </p>
            <div className="flex flex-wrap gap-gutter-md pt-gutter-xs">
              <a
                href="#partner"
                className="inline-flex items-center justify-center px-gutter-lg py-3 rounded bg-deep-navy hover:bg-forest-green text-on-deep-navy font-body text-label-lg transition-colors duration-state-change"
              >
                Partner With Us
              </a>
              <a
                href="#milestones"
                className="inline-flex items-center justify-center px-gutter-lg py-3 rounded bg-quest-gold hover:bg-quest-gold-hover text-on-quest-gold font-body text-label-lg transition-colors duration-state-change"
              >
                See Stream Milestones
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <MediaFrame
              aspect="16/9"
              badge="Stock Photo · 16:9"
              media={siteMedia.streamPhoto}
              badgeClassName="bg-play-blue text-on-play-blue"
              title="Community LAN & charity stream"
              caption="Creators, co-op nights, and local tournaments"
              footer="Stream kit + overlays provided"
            />
          </div>
        </div>
      </section>

      {/* MILESTONE-TO-PASS EXPLAINER */}
      <section
        id="milestones"
        className="max-w-7xl mx-auto px-gutter-md md:px-page-x py-section-y space-y-gutter-xl"
      >
        <div>
          <span className="font-eyebrow text-eyebrow uppercase text-forest-green">
            Milestone-to-Pass
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy mt-1">
            Every Stream Goal Unlocks Real Play
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {STREAM_MILESTONES.map((milestone) => (
            <article
              key={milestone.amount}
              className="bg-surface-card border border-border-warm rounded-lg p-gutter-lg space-y-gutter-sm"
            >
              <span
                className={`inline-flex px-3 py-1 rounded-full text-label-sm tabular-nums ${milestone.badgeClass}`}
              >
                {milestone.amount}
              </span>
              <h3 className="font-headline text-headline-md text-deep-navy">{milestone.title}</h3>
              <p className="text-body-md text-muted-ink">{milestone.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* UPCOMING EVENTS & PARTNER CTA */}
      <section
        id="partner"
        className="max-w-7xl mx-auto px-gutter-md md:px-page-x pb-section-y space-y-gutter-xl"
      >
        <div>
          <span className="font-eyebrow text-eyebrow uppercase text-forest-green">
            Upcoming Events
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy mt-1">
            Join the Next Quest
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
          <article className="bg-surface-card border border-border-warm rounded-lg p-gutter-xl flex flex-col justify-between gap-gutter-md">
            <div className="space-y-gutter-sm">
              <span className="inline-flex px-3 py-1 rounded-full bg-play-blue text-on-play-blue text-label-sm">
                Creator Marathon
              </span>
              <h3 className="font-headline text-headline-md text-deep-navy">
                Grand Rapids Charity Stream Weekend
              </h3>
              <p className="text-body-md text-muted-ink">
                Date TBD · Online + West Michigan creators teaming up to fund 10 Single-Day Passes.
              </p>
            </div>
            <a
              href={`mailto:${CONTACT_EMAIL}?subject=Charity%20Stream%20Weekend`}
              className="inline-flex self-start items-center justify-center px-gutter-lg py-2.5 rounded bg-play-blue hover:bg-play-blue-hover text-on-play-blue font-body text-label-lg transition-colors duration-state-change"
            >
              Sign Up to Stream
            </a>
          </article>

          <article className="bg-deep-navy text-on-deep-navy rounded-lg p-gutter-xl flex flex-col justify-between gap-gutter-md">
            <div className="space-y-gutter-sm">
              <span className="inline-flex px-3 py-1 rounded-full bg-quest-gold text-on-quest-gold text-label-sm">
                Local Community
              </span>
              <h3 className="font-headline text-headline-md text-on-deep-navy">
                Host Your Own Game Night
              </h3>
              <p className="text-body-md text-on-deep-navy">
                Board game cafes, Discord servers, and campus clubs—we&apos;ll set up your Zeffy
                campaign and milestone graphics.
              </p>
            </div>
            <a
              href={`mailto:${CONTACT_EMAIL}?subject=Partner%20Game%20Night`}
              className="inline-flex self-start items-center justify-center px-gutter-lg py-2.5 rounded bg-quest-gold hover:bg-quest-gold-hover text-on-quest-gold font-body text-label-lg transition-colors duration-state-change"
            >
              Partner With Us
            </a>
          </article>
        </div>
      </section>
    </main>
  )
}
