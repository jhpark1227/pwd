/** 날짜를 시안 표기(2026.11.24)로 바꾼다. */
export const formatDate = (date: string) => {
  const d = new Date(date)
  if (Number.isNaN(d.getTime())) return date
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}.${pad(d.getMonth() + 1)}.${pad(d.getDate())}`
}
