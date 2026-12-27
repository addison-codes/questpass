'use client'

import { OUTING_OPTIONS } from '@/lib/siteConfig'
import Link from 'next/link'
import React, { useState } from 'react'

type OutingOption = (typeof OUTING_OPTIONS)[number]

export const RequestPassForm: React.FC = () => {
  const [caregiverName, setCaregiverName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [familySizeAndAges, setFamilySizeAndAges] = useState('')
  const [outingIdea, setOutingIdea] = useState<OutingOption>(OUTING_OPTIONS[0])
  const [preferredTiming, setPreferredTiming] = useState('')
  const [needsSupport, setNeedsSupport] = useState(false)
  const [notes, setNotes] = useState('')

  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError(null)
    setSubmitting(true)

    try {
      const response = await fetch('/api/pass-requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          caregiverName,
          email,
          phone,
          familySizeAndAges,
          outingIdea,
          preferredTiming,
          needsSupport,
          notes,
        }),
      })

      const data = await response.json().catch(() => ({}))

      if (!response.ok) {
        setError(data?.error || 'Could not send your request. Please check your details and try again.')
        return
      }

      setSubmitted(true)
    } catch {
      setError('Network error while sending your request. Please try again in a moment.')
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <div className="bg-surface-card border border-border-warm rounded-xl p-gutter-xl text-center space-y-gutter-md">
        <span className="inline-flex px-3 py-1 rounded-full bg-quest-gold text-on-quest-gold text-label-sm">
          Request Received
        </span>
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy">
          Thank you, {caregiverName}!
        </h2>
        <p className="text-body-md text-muted-ink max-w-prose mx-auto">
          We received your Quest Pass request and will follow up at{' '}
          <span className="font-bold text-deep-navy">{email}</span> soon to help plan a stress-free
          day of play for your family.
        </p>
        <div className="pt-gutter-sm">
          <Link
            href="/"
            className="inline-flex items-center justify-center px-gutter-lg py-2.5 rounded bg-forest-green hover:bg-forest-green-hover text-on-forest-green font-body text-label-lg transition-colors duration-state-change"
          >
            Back to Home
          </Link>
        </div>
      </div>
    )
  }

  const inputClass =
    'w-full px-gutter-md py-2.5 rounded bg-warm-cream border border-border-warm text-body-md text-deep-navy placeholder:text-muted-ink focus:border-play-blue focus:ring-2 focus:ring-play-blue/30 focus:outline-none'

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-surface-card border border-border-warm rounded-xl p-gutter-xl space-y-gutter-lg"
    >
      {error && (
        <div
          role="alert"
          className="rounded border-2 border-deep-navy bg-quest-gold/25 px-gutter-md py-gutter-sm text-body-sm text-deep-navy"
        >
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
        <label className="flex flex-col gap-gutter-xs">
          <span className="text-label-lg text-deep-navy">Caregiver Name</span>
          <input
            type="text"
            required
            value={caregiverName}
            onChange={(e) => setCaregiverName(e.target.value)}
            placeholder="Jordan Taylor"
            className={inputClass}
          />
        </label>

        <label className="flex flex-col gap-gutter-xs">
          <span className="text-label-lg text-deep-navy">Email</span>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className={inputClass}
          />
        </label>

        <label className="flex flex-col gap-gutter-xs">
          <span className="text-label-lg text-deep-navy">Phone (optional)</span>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="(616) 555-0148"
            className={inputClass}
          />
        </label>

        <label className="flex flex-col gap-gutter-xs">
          <span className="text-label-lg text-deep-navy">Family Size &amp; Kids&apos; Ages</span>
          <input
            type="text"
            required
            value={familySizeAndAges}
            onChange={(e) => setFamilySizeAndAges(e.target.value)}
            placeholder="e.g., 2 adults, 3 kids (ages 4, 7, 11)"
            className={inputClass}
          />
        </label>

        <label className="flex flex-col gap-gutter-xs">
          <span className="text-label-lg text-deep-navy">Outing Idea</span>
          <select
            value={outingIdea}
            onChange={(e) => setOutingIdea(e.target.value as OutingOption)}
            className={inputClass}
          >
            {OUTING_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-gutter-xs">
          <span className="text-label-lg text-deep-navy">Preferred Timing</span>
          <input
            type="text"
            value={preferredTiming}
            onChange={(e) => setPreferredTiming(e.target.value)}
            placeholder="e.g., Any Saturday next month"
            className={inputClass}
          />
        </label>
      </div>

      <label className="flex items-center gap-gutter-sm cursor-pointer">
        <input
          type="checkbox"
          checked={needsSupport}
          onChange={(e) => setNeedsSupport(e.target.checked)}
          className="w-5 h-5 rounded border-border-warm text-forest-green focus:ring-play-blue"
        />
        <span className="text-body-md text-deep-navy font-semibold">
          Transportation or meal support?
        </span>
      </label>

      <label className="flex flex-col gap-gutter-xs">
        <span className="text-label-lg text-deep-navy">Notes</span>
        <textarea
          rows={4}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Accessibility needs, favorite snacks, or anything else that helps make the day easy."
          className={inputClass}
        />
      </label>

      <div className="pt-gutter-xs">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center px-gutter-xl py-3 rounded bg-forest-green hover:bg-forest-green-hover disabled:opacity-60 text-on-forest-green font-body text-label-lg transition-colors duration-state-change"
        >
          {submitting ? 'Sending...' : 'Send Our Request'}
        </button>
      </div>
    </form>
  )
}
