import { OUTING_OPTIONS } from '@/lib/siteConfig'
import configPromise from '@payload-config'
import { NextResponse } from 'next/server'
import { getPayload } from 'payload'

type OutingOption = (typeof OUTING_OPTIONS)[number]

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function POST(request: Request) {
  try {
    const body = await request.json()

    const caregiverName = typeof body.caregiverName === 'string' ? body.caregiverName.trim() : ''
    const email = typeof body.email === 'string' ? body.email.trim() : ''
    const phone = typeof body.phone === 'string' ? body.phone.trim() : ''
    const familySizeAndAges =
      typeof body.familySizeAndAges === 'string' ? body.familySizeAndAges.trim() : ''
    const outingIdea = typeof body.outingIdea === 'string' ? body.outingIdea.trim() : ''
    const preferredTiming =
      typeof body.preferredTiming === 'string' ? body.preferredTiming.trim() : ''
    const needsSupport = Boolean(body.needsSupport)
    const notes = typeof body.notes === 'string' ? body.notes.trim() : ''

    if (!caregiverName) {
      return NextResponse.json({ error: 'Please enter a caregiver name.' }, { status: 400 })
    }
    if (!email || !EMAIL_REGEX.test(email)) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 })
    }
    if (!familySizeAndAges) {
      return NextResponse.json(
        { error: "Please share your family size and kids' ages." },
        { status: 400 },
      )
    }
    if (!OUTING_OPTIONS.includes(outingIdea as OutingOption)) {
      return NextResponse.json({ error: 'Please choose an outing idea.' }, { status: 400 })
    }

    const payload = await getPayload({ config: configPromise })

    const created = await payload.create({
      collection: 'pass-requests',
      data: {
        caregiverName,
        email,
        phone: phone || undefined,
        familySizeAndAges,
        outingIdea: outingIdea as OutingOption,
        preferredTiming: preferredTiming || undefined,
        needsSupport,
        notes: notes || undefined,
      },
    })

    return NextResponse.json({ id: created.id, ok: true }, { status: 201 })
  } catch (err) {
    console.error('Failed to submit pass request:', err)
    return NextResponse.json(
      { error: 'Something went wrong while sending your request. Please try again.' },
      { status: 500 },
    )
  }
}
