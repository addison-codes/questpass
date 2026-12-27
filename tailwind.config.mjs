/** @type {import('tailwindcss').Config} */
const config = {
  theme: {
    extend: {
      colors: {
        'quest-gold': '#F5B027',
        'on-quest-gold': '#1C2A3A',
        'quest-gold-hover': '#E09B14',
        'forest-green': '#2A5242',
        'on-forest-green': '#FAF8F5',
        'forest-green-hover': '#204033',
        'play-blue': '#38B6FF',
        'on-play-blue': '#1C2A3A',
        'play-blue-hover': '#1FA4F0',
        'warm-cream': '#FAF8F5',
        'on-warm-cream': '#1C2A3A',
        'deep-navy': '#1C2A3A',
        'on-deep-navy': '#FAF8F5',
        'surface-card': '#FFFFFF',
        'on-surface-card': '#1C2A3A',
        'border-warm': '#E6E0D4',
        'muted-ink': '#4A5868',
      },
      borderRadius: {
        sm: '8px',
        DEFAULT: '12px',
        md: '12px',
        lg: '16px',
        xl: '24px',
        full: '9999px',
      },
      spacing: {
        'gutter-xs': '4px',
        'gutter-sm': '8px',
        'gutter-md': '16px',
        'gutter-lg': '24px',
        'gutter-xl': '32px',
        'section-y': '64px',
        'page-x': '32px',
      },
      fontFamily: {
        display: ['var(--font-exo-2)', 'sans-serif'],
        headline: ['var(--font-exo-2)', 'sans-serif'],
        eyebrow: ['var(--font-exo-2)', 'sans-serif'],
        body: ['var(--font-nunito)', 'sans-serif'],
        label: ['var(--font-nunito)', 'sans-serif'],
      },
      fontSize: {
        'display-lg': ['48px', { lineHeight: '54px', letterSpacing: '-0.96px', fontWeight: '800' }],
        'display-lg-mobile': [
          '32px',
          { lineHeight: '38px', letterSpacing: '-0.48px', fontWeight: '800' },
        ],
        'headline-lg': ['34px', { lineHeight: '40px', letterSpacing: '-0.51px', fontWeight: '800' }],
        'headline-lg-mobile': [
          '28px',
          { lineHeight: '34px', letterSpacing: '-0.28px', fontWeight: '800' },
        ],
        'headline-md': ['24px', { lineHeight: '30px', letterSpacing: '-0.24px', fontWeight: '700' }],
        eyebrow: ['12px', { lineHeight: '16px', letterSpacing: '1.68px', fontWeight: '800' }],
        'body-lg': ['18px', { lineHeight: '29px', letterSpacing: '0px', fontWeight: '400' }],
        'body-md': ['16px', { lineHeight: '26px', letterSpacing: '0px', fontWeight: '400' }],
        'body-sm': ['14px', { lineHeight: '21px', letterSpacing: '0px', fontWeight: '600' }],
        'label-lg': ['15px', { lineHeight: '20px', letterSpacing: '0px', fontWeight: '700' }],
        'label-sm': ['12px', { lineHeight: '16px', letterSpacing: '0.24px', fontWeight: '700' }],
      },
      transitionDuration: {
        'state-change': '150ms',
        'surface-enter': '240ms',
      },
      transitionDelay: {
        'state-change': '0ms',
        'surface-enter': '0ms',
      },
      transitionTimingFunction: {
        'state-change': 'ease-out',
        'surface-enter': 'cubic-bezier(0.2, 0, 0, 1)',
      },
      typography: {
        DEFAULT: {
          css: [
            {
              '--tw-prose-body': 'var(--text)',
              '--tw-prose-headings': 'var(--text)',
              h1: {
                fontWeight: 'normal',
                marginBottom: '0.25em',
              },
            },
          ],
        },
        base: {
          css: [
            {
              h1: {
                fontSize: '2.5rem',
              },
              h2: {
                fontSize: '1.25rem',
                fontWeight: 600,
              },
            },
          ],
        },
        md: {
          css: [
            {
              h1: {
                fontSize: '3.5rem',
              },
              h2: {
                fontSize: '1.5rem',
              },
            },
          ],
        },
      },
    },
  },
}

export default config
