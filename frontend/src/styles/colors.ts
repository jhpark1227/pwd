/**
 * 디자인 토큰 — Penpot "Redesign" 라이브러리의 color/* 값.
 * 이름은 역할 기준이다 (ink = 가장 진한 글자, line = 구분선 …).
 */
export const colors = {
  // 텍스트
  ink: '#191F28',
  strong: '#333D4B',
  body: '#4E5968',
  sub: '#6B7684',
  faint: '#8B95A1',
  icon: '#B0B8C1',

  // 면·선
  white: '#FFFFFF',
  panel: '#F9FAFB',
  chip: '#F2F4F6',
  line: '#E5E8EB',
  border: '#D1D6DB',

  // 포인트
  blue: '#3182F6',
  blueBg: '#E8F3FF',
  blueHover: '#D6E8FF',
  success: '#4CBB8A',
  danger: '#F04452',
}

export type Colors = typeof colors
