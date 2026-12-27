import type { CollectionConfig } from 'payload'

import { anyone } from '../access/anyone'
import { authenticated } from '../access/authenticated'
import { OUTING_OPTIONS } from '../lib/siteConfig'

export const PassRequests: CollectionConfig = {
  slug: 'pass-requests',
  labels: {
    singular: 'Pass Request',
    plural: 'Pass Requests',
  },
  access: {
    create: anyone,
    read: authenticated,
    update: authenticated,
    delete: authenticated,
  },
  admin: {
    useAsTitle: 'caregiverName',
    defaultColumns: ['caregiverName', 'email', 'outingIdea', 'needsSupport', 'createdAt'],
  },
  fields: [
    {
      name: 'caregiverName',
      type: 'text',
      label: 'Caregiver Name',
      required: true,
    },
    {
      name: 'email',
      type: 'email',
      label: 'Email',
      required: true,
    },
    {
      name: 'phone',
      type: 'text',
      label: 'Phone (optional)',
    },
    {
      name: 'familySizeAndAges',
      type: 'text',
      label: "Family Size & Kids' Ages",
      required: true,
    },
    {
      name: 'outingIdea',
      type: 'select',
      label: 'Outing Idea',
      required: true,
      options: OUTING_OPTIONS.map((option) => ({
        label: option,
        value: option,
      })),
    },
    {
      name: 'preferredTiming',
      type: 'text',
      label: 'Preferred Timing',
    },
    {
      name: 'needsSupport',
      type: 'checkbox',
      label: 'Transportation or meal support?',
      defaultValue: false,
    },
    {
      name: 'notes',
      type: 'textarea',
      label: 'Notes',
    },
  ],
  hooks: {
    afterChange: [
      async ({ doc, operation }) => {
        if (operation === 'create') {
          // TODO: send email notification
          void doc
        }
        return doc
      },
    ],
  },
  timestamps: true,
}
