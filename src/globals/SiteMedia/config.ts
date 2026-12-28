import type { GlobalConfig } from 'payload'

export const SiteMedia: GlobalConfig = {
  slug: 'site-media',
  label: 'Site Media',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'heroPhoto',
      label: 'Home: Hero Photo (16:9)',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'gamingPhoto',
      label: 'Home: Gaming & Stream Photo (4:3)',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'aboutPhoto',
      label: 'About: AA Photo (1:1)',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'questPhoto',
      label: 'Quest Pass: Kids Playing Photo (4:3)',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'streamPhoto',
      label: 'Gaming: Stream Photo (16:9)',
      type: 'upload',
      relationTo: 'media',
    },
  ],
}
