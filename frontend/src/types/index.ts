import type { ExtendedRecordMap } from 'notion-types'

export type TPostStatus = 'Private' | 'Public' | 'PublicOnDetail'
export type TPostType = 'Post' | 'Paper' | 'Page'

export type TPost = {
  id: string
  date: { start_date: string }
  type: TPostType[]
  slug: string
  tags?: string[]
  tagIds?: string[]
  category?: string[]
  categoryId?: string
  /** 카테고리의 Notion 옵션 색 이름 (예: blue). 칩 색을 고를 때 쓴다. */
  categoryColor?: string
  summary?: string
  author?: {
    id: string
    name: string
    profile_photo?: string
  }[]
  title: string
  status: TPostStatus[]
  createdTime: string
  fullWidth: boolean
  thumbnail?: string
  viewCount?: number
}

export type PostDetail = TPost & {
  recordMap: ExtendedRecordMap
}

export type TPosts = TPost[]

export type TTags = {
  [tagName: string]: number
}

export type TCategories = {
  [category: string]: number
}
