/**
 * 카테고리 칩 색 — 글 응답의 category.color(Notion 옵션 색 이름)로 고른다.
 * blue·purple·orange는 시안의 Dev·PS·Life 색이고, 나머지는 같은 톤으로 맞춘 값이다.
 */
type ChipColor = { text: string; bg: string }

const CATEGORY_COLORS: Record<string, ChipColor> = {
  blue: { text: '#3182F6', bg: '#E8F3FF' },
  purple: { text: '#7C5CE0', bg: '#F0EAFF' },
  orange: { text: '#E8590C', bg: '#FFF0E0' },
  green: { text: '#2F9E6E', bg: '#E5F6EE' },
  yellow: { text: '#B7791F', bg: '#FFF6D6' },
  red: { text: '#E03131', bg: '#FFEBEB' },
  pink: { text: '#D6336C', bg: '#FFE8F0' },
  brown: { text: '#8D5B3A', bg: '#F5ECE6' },
  gray: { text: '#4E5968', bg: '#F2F4F6' },
  default: { text: '#4E5968', bg: '#F2F4F6' },
}

export const getCategoryColor = (color?: string): ChipColor =>
  CATEGORY_COLORS[color ?? 'default'] ?? CATEGORY_COLORS.default
