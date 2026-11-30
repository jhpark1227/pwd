import type { TPost } from 'src/types'

export const formatDate = (date: string, lang = 'ko-KR') => {
  return new Date(date).toLocaleDateString(lang, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export const getAllSelectItemsFromPosts = (
  field: 'tags' | 'category',
  posts: TPost[]
): Record<string, number> => {
  const result: Record<string, number> = {}
  posts.forEach((post) => {
    const items = post[field]
    if (items) {
      items.forEach((item) => {
        result[item] = (result[item] || 0) + 1
      })
    }
  })
  return result
}
