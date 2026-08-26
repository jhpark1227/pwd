import type { TPost } from 'src/types'

export type PostResponse = {
  notionPageId: string
  title: string
  excerpt: string | null
  publishedDate: string
  category: { notionOptionId: string; name: string; color: string } | null
  tags: { notionOptionId: string; name: string; color: string }[]
  pinned: boolean
  viewCount: number
}

export function mapPostResponse(post: PostResponse): TPost {
  return {
    id: post.notionPageId,
    slug: post.notionPageId,
    title: post.title,
    summary: post.excerpt ?? undefined,
    date: { start_date: post.publishedDate },
    createdTime: post.publishedDate,
    category: post.category ? [post.category.name] : undefined,
    tags: post.tags.map((t) => t.name),
    type: ['Post'],
    status: ['Public'],
    fullWidth: false,
    viewCount: post.viewCount,
  }
}
