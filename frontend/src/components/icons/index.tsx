import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement>

const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
}

export const SearchIcon = (props: IconProps) => (
  <svg {...base} strokeWidth={2.2} {...props}>
    <circle cx="9.5" cy="9.5" r="6.4" />
    <path d="M14.5 14.5 21 21" />
  </svg>
)

export const ChevronLeftIcon = (props: IconProps) => (
  <svg {...base} strokeWidth={2.2} {...props}>
    <path d="M15 18 9 12l6-6" />
  </svg>
)

export const ChevronRightIcon = (props: IconProps) => (
  <svg {...base} strokeWidth={2.2} {...props}>
    <path d="m9 6 6 6-6 6" />
  </svg>
)

export const LinkIcon = (props: IconProps) => (
  <svg {...base} strokeWidth={2} {...props}>
    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
  </svg>
)

export const SparkIcon = (props: IconProps) => (
  <svg {...base} strokeWidth={2} {...props}>
    <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z" />
    <path d="M19 16l.7 1.8 1.8.7-1.8.7L19 21l-.7-1.8-1.8-.7 1.8-.7L19 16Z" />
  </svg>
)

export const CloseIcon = (props: IconProps) => (
  <svg {...base} strokeWidth={2} {...props}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
)

export const ArrowUpIcon = (props: IconProps) => (
  <svg {...base} strokeWidth={2.2} {...props}>
    <path d="M12 19V5M5 12l7-7 7 7" />
  </svg>
)
