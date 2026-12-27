import { RequestPassForm } from '@/components/RequestPassForm'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Request a Quest Pass',
  description: 'Request a stress-free day of PLAY for your foster, adoptive, or kinship family.',
  robots: {
    index: false,
    follow: false,
  },
}

export default function RequestPassPage() {
  return (
    <main className="flex-1 max-w-3xl w-full mx-auto px-gutter-md md:px-page-x py-section-y space-y-gutter-xl">
      <header className="space-y-gutter-sm text-center">
        <span className="font-eyebrow text-eyebrow uppercase text-forest-green">
          For Foster, Adoptive &amp; Kinship Families
        </span>
        <h1 className="font-display text-display-lg-mobile md:text-display-lg text-deep-navy text-balance">
          Ready for a day off from the stress?
        </h1>
        <p className="text-body-lg text-muted-ink max-w-prose mx-auto">
          Tell us what sounds fun for your crew. We handle the tickets, parking, and little extras
          so you can just show up and enjoy being together.
        </p>
      </header>

      <RequestPassForm />
    </main>
  )
}
