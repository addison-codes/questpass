import clsx from 'clsx'
import React from 'react'

export interface LogoProps {
  className?: string
  variant?: 'light' | 'dark'
  showWordmark?: boolean
  loading?: 'lazy' | 'eager'
  priority?: 'auto' | 'high' | 'low'
}

/**
 * Quest Pass Charities reusable SVG logo mark + wordmark.
 * - `variant="light"` (default): dark navy outline/text for Warm Cream / White surfaces.
 * - `variant="dark"`: warm cream outline/text for Deep Navy / Forest Green surfaces.
 */
export const Logo: React.FC<LogoProps> = ({
  className,
  variant = 'light',
  showWordmark = true,
}) => {
  const isDark = variant === 'dark'
  const strokeColor = isDark ? '#FAF8F5' : '#1C2A3A'
  const notchFill = isDark ? '#1C2A3A' : '#FFFFFF'
  const textClass = isDark ? 'text-on-deep-navy' : 'text-deep-navy'

  return (
    <span className={clsx('inline-flex items-center gap-3 shrink-0', className)}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 110 116"
        width={40}
        height={42}
        role="img"
        aria-label="Quest Pass Charities"
        className="shrink-0"
      >
        <g transform="translate(58, 44) rotate(-18)">
          <path
            d="M -16 -14 L 10 -14 A 4 4 0 0 0 18 -14 L 30 -14 Q 34 -14 34 -10 L 34 10 Q 34 14 30 14 L 18 14 A 4 4 0 0 0 10 14 L -16 14 Q -20 14 -20 10 L -20 -10 Q -20 -14 -16 -14 Z"
            fill="#38B6FF"
            stroke={strokeColor}
            strokeWidth={isDark ? 3.5 : 4.5}
            strokeLinejoin="round"
          />
          <rect x="12.5" y="-7.5" width="3.5" height="5.5" rx="1.75" fill={notchFill} />
          <rect x="12.5" y="2" width="3.5" height="5.5" rx="1.75" fill={notchFill} />
        </g>

        <g transform="translate(58, 72) rotate(18)">
          <path
            d="M -16 -14 L 10 -14 A 4 4 0 0 0 18 -14 L 30 -14 Q 34 -14 34 -10 L 34 10 Q 34 14 30 14 L 18 14 A 4 4 0 0 0 10 14 L -16 14 Q -20 14 -20 10 L -20 -10 Q -20 -14 -16 -14 Z"
            fill="#38B6FF"
            stroke={strokeColor}
            strokeWidth={isDark ? 3.5 : 4.5}
            strokeLinejoin="round"
          />
          <rect x="12.5" y="-7.5" width="3.5" height="5.5" rx="1.75" fill={notchFill} />
          <rect x="12.5" y="2" width="3.5" height="5.5" rx="1.75" fill={notchFill} />
        </g>

        <g transform="translate(61, 58)">
          <path
            d="M -16 -14 L 10 -14 A 4 4 0 0 0 18 -14 L 30 -14 Q 34 -14 34 -10 L 34 10 Q 34 14 30 14 L 18 14 A 4 4 0 0 0 10 14 L -16 14 Q -20 14 -20 10 L -20 -10 Q -20 -14 -16 -14 Z"
            fill="#2A5242"
            stroke={strokeColor}
            strokeWidth={isDark ? 3.5 : 4.5}
            strokeLinejoin="round"
          />
          <rect x="12.5" y="-7.5" width="3.5" height="5.5" rx="1.75" fill={notchFill} />
          <rect x="12.5" y="2" width="3.5" height="5.5" rx="1.75" fill={notchFill} />
        </g>

        <path
          d="M 32.5 17.5 Q 37.5 12 42.5 17.5 L 58.5 34.5 Q 62.5 39 60 44.5 L 40.5 98.5 Q 37.5 104 34.5 98.5 L 15 44.5 Q 12.5 39 16.5 34.5 Z"
          fill="#F5B027"
          stroke={strokeColor}
          strokeWidth={isDark ? 4 : 5}
          strokeLinejoin="round"
        />
        <path
          d="M 37.5 33 L 46 43.5 L 37.5 64.5 L 29 43.5 Z"
          fill="#1C2A3A"
          stroke="#1C2A3A"
          strokeWidth={1.5}
          strokeLinejoin="round"
        />
      </svg>

      {showWordmark && (
        <span className="leading-none flex flex-col">
          <span className={clsx('font-headline text-headline-md', textClass)}>Quest Pass</span>
          <span className={clsx('font-body text-label-sm tracking-widest uppercase', textClass)}>
            Charities
          </span>
        </span>
      )}
    </span>
  )
}
