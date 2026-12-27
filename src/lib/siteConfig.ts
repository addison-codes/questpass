export const ZEFFY_DONATE_URL =
  'https://www.zeffy.com/en-US/donation-form/donate-to-help-foster-families'

export const GOAL_2027 = 10000

export const CONTACT_EMAIL = 'hello@questpass.org'
export const LOCATION_LABEL = 'Grand Rapids, Michigan'

export const NAV_LINKS = [
  { href: '/about', label: 'About' },
  { href: '/the-quest-pass', label: 'The Quest Pass' },
  { href: '/gaming-events', label: 'Gaming & Events' },
  { href: '/#candles', label: 'Candles' },
] as const

export const LIGHT_INITIATIVE_URL = 'https://www.thelightinitiative.org'

export const PASS_TIERS_2027 = [
  {
    id: 'single-day',
    badge: '~ $125 each',
    badgeClass: 'bg-play-blue text-on-play-blue',
    title: '30 Single-Day Passes',
    description: "Zoo, children's museum, trampoline park, or a favorite day out close to home.",
    footer: 'Tier 01 · Local Outings',
    dark: false,
  },
  {
    id: 'memberships',
    badge: '~ $225 each',
    badgeClass: 'bg-forest-green text-on-forest-green',
    title: '10 Year-Long Memberships',
    description: 'A full year of repeat adventures and family traditions.',
    footer: 'Tier 02 · Year-Round Joy',
    dark: false,
  },
  {
    id: 'big-day-trips',
    badge: '~ $500 each',
    badgeClass: 'bg-quest-gold text-on-quest-gold',
    title: '3 Big Fun Day Trips',
    description: 'Full-day regional trips like an amusement park or MLB game with extras covered.',
    footer: 'Tier 03 · Regional Trips',
    dark: false,
  },
  {
    id: 'grand-getaway',
    badge: '~ $1,500',
    badgeClass: 'bg-quest-gold text-on-quest-gold',
    title: '1 Grand Getaway',
    description:
      'Our flagship 2027 trip sending a family to Great Wolf Lodge in Traverse City for a long weekend.',
    footer: 'Tier 04 · Flagship Trip',
    dark: true,
  },
] as const

export const PLAY_PILLARS = [
  {
    letter: 'P',
    word: 'Providing',
    short: 'Tickets, passes, memberships, transportation, and meals when needed.',
    expandedTitle: 'Covering the practical pieces',
    expanded:
      'From admission tickets and annual memberships to gas cards, parking, and family lunches—we handle the line items that add up fast.',
    badgeClass: 'bg-quest-gold text-on-quest-gold',
  },
  {
    letter: 'L',
    word: 'Leisure',
    short: 'Real downtime with as few responsibilities as possible.',
    expandedTitle: 'Permission to just exhale',
    expanded:
      'No forms to justify, no hoop-jumping—just an unhurried day off where caregivers can focus on their kids instead of logistics.',
    badgeClass: 'bg-play-blue text-on-play-blue',
  },
  {
    letter: 'A',
    word: 'Adventure',
    short: 'Shared new experiences that help caregivers, kids, and foster siblings bond.',
    expandedTitle: 'Shared memories that stick',
    expanded:
      'New places—zoos, museums, ballparks, and weekend getaways—give caregivers, kids, and foster siblings joyful common ground.',
    badgeClass: 'bg-forest-green text-on-forest-green',
  },
  {
    letter: 'Y',
    word: 'Yesses',
    short: 'After hearing "no" way too often, a whole day of simple, happy yesses.',
    expandedTitle: 'A whole day of happy yesses',
    expanded:
      'Kids in care hear "no" and "wait" far too often. A Quest Pass makes room for simple, joyful yesses all day long.',
    badgeClass: 'bg-deep-navy text-on-deep-navy',
  },
] as const

export const STREAM_MILESTONES = [
  {
    amount: '$125 Raised',
    badgeClass: 'bg-play-blue text-on-play-blue',
    title: '1 Single-Day Pass Unlocked',
    description: 'Covers zoo, museum, or trampoline park tickets plus snacks for a local family.',
  },
  {
    amount: '$225 Raised',
    badgeClass: 'bg-forest-green text-on-forest-green',
    title: '1 Year-Long Membership',
    description: 'Unlocks a full year of repeat visits and weekend traditions close to home.',
  },
  {
    amount: '$500 Raised',
    badgeClass: 'bg-quest-gold text-on-quest-gold',
    title: '1 Big Fun Day Trip',
    description: 'Sends a family to an amusement park or ballgame with extras covered.',
  },
] as const

export const OUTING_OPTIONS = [
  'Zoo',
  'Museum',
  'Trampoline Park',
  'Park & Lunch',
  'Big Day Trip',
  'Surprise Us',
] as const
