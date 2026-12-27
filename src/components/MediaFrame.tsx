import clsx from 'clsx'
import React from 'react'

interface MediaFrameProps {
  aspect: '16/9' | '4/3' | '1/1'
  badge?: string
  badgeClassName?: string
  title: string
  caption?: string
  footer?: string
  offsetColor?: 'gold' | 'blue' | 'none'
  icon?: 'photo' | 'gamepad' | 'none'
  showSparkle?: boolean
  className?: string
}

const aspectClasses = {
  '16/9': 'aspect-video',
  '4/3': 'aspect-[4/3]',
  '1/1': 'aspect-square',
}

/**
 * Clean responsive placeholder frame for stock photos dropped into /public/images/ later.
 */
export const MediaFrame: React.FC<MediaFrameProps> = ({
  aspect,
  badge,
  badgeClassName = 'bg-play-blue text-on-play-blue',
  title,
  caption,
  footer,
  offsetColor = 'none',
  icon = 'none',
  showSparkle = false,
  className,
}) => {
  const frame = (
    <div
      className={clsx(
        'relative rounded-xl bg-surface-card border-2 border-deep-navy p-gutter-lg flex flex-col justify-between overflow-hidden',
        aspectClasses[aspect],
        className,
      )}
    >
      <div className="flex items-center justify-between gap-2">
        {badge ? (
          <span
            className={clsx(
              'inline-flex self-start items-center px-3 py-1 rounded-full text-label-sm',
              badgeClassName,
            )}
          >
            {badge}
          </span>
        ) : (
          <span />
        )}
        {showSparkle && (
          <svg className="w-6 h-6 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M12 2 Q12 10 20 10 Q12 10 12 18 Q12 10 4 10 Q12 10 12 2 Z"
              fill="#F5B027"
              stroke="#1C2A3A"
              strokeWidth={2}
              strokeLinejoin="round"
            />
          </svg>
        )}
      </div>

      <div className="my-auto text-center px-gutter-sm">
        {icon === 'photo' && (
          <svg
            className="w-12 h-12 mx-auto mb-gutter-sm text-forest-green"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <rect width="18" height="18" x="3" y="3" rx="3" />
            <circle cx="9" cy="9" r="2" />
            <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
          </svg>
        )}
        {icon === 'gamepad' && (
          <svg
            className="w-10 h-10 mx-auto mb-gutter-sm text-deep-navy"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <line x1="6" x2="10" y1="12" y2="12" />
            <line x1="8" x2="8" y1="10" y2="14" />
            <line x1="15" x2="15.01" y1="13" y2="13" />
            <line x1="18" x2="18.01" y1="11" y2="11" />
            <rect width="20" height="12" x="2" y="6" rx="4" />
          </svg>
        )}
        <p className="font-headline text-headline-md text-deep-navy">{title}</p>
        {caption && <p className="text-body-sm text-muted-ink mt-1">{caption}</p>}
      </div>

      {footer ? (
        <div className="text-label-sm text-forest-green font-bold">{footer}</div>
      ) : (
        <span />
      )}
    </div>
  )

  if (offsetColor === 'none') {
    return frame
  }

  return (
    <div className="relative">
      <div
        className={clsx(
          'absolute inset-0 translate-x-3 translate-y-3 rounded-xl border-2 border-deep-navy',
          offsetColor === 'gold' ? 'bg-quest-gold' : 'bg-play-blue',
        )}
        aria-hidden="true"
      />
      {frame}
    </div>
  )
}
