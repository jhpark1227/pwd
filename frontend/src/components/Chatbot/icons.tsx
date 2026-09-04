import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement>

/** 런처 기본 아이콘 — 말풍선 + 점 3개 */
export const ChatDotsIcon = (props: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
    <path
      d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z"
      fill="currentColor"
    />
    <circle cx="8.75" cy="11.5" r="1.15" fill="var(--chat-dot, #2563EB)" />
    <circle cx="12.5" cy="11.5" r="1.15" fill="var(--chat-dot, #2563EB)" />
    <circle cx="16.25" cy="11.5" r="1.15" fill="var(--chat-dot, #2563EB)" />
  </svg>
)

/** 접기 아이콘 */
export const ChevronDownIcon = (props: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
    <path
      d="m6 9 6 6 6-6"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

/** 닫기 아이콘 */
export const CloseIcon = (props: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
    <path
      d="M18 6 6 18M6 6l12 12"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

/** 전송 아이콘 */
export const SendIcon = (props: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
    <path
      d="M21.5 12 3.5 4.5l2.7 7.5-2.7 7.5L21.5 12Z"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path d="M6.2 12h15.3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
)

/** 봇 아바타 아이콘 — 환영 화면 및 답변 말풍선 옆 */
export const RobotIcon = (props: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
    <path d="M12 3v2.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    <circle cx="12" cy="2.4" r="1.2" fill="currentColor" />
    <rect
      x="3.5"
      y="6"
      width="17"
      height="12"
      rx="4"
      stroke="currentColor"
      strokeWidth="1.6"
    />
    <circle cx="9" cy="12" r="1.5" fill="currentColor" />
    <circle cx="15" cy="12" r="1.5" fill="currentColor" />
    <path
      d="M1.5 11v2.5M22.5 11v2.5"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </svg>
)
