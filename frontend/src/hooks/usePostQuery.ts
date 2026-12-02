import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { apiFetch } from 'src/libs/api'
import type { PostDetail } from 'src/types'
import type { ExtendedRecordMap } from 'notion-types'

type PostDetailApiResponse = {
  notionPageId: string
  title: string
  content: ExtendedRecordMap
  publishedDate: string
  category: { notionOptionId: string; name: string; color: string } | null
  tags: { notionOptionId: string; name: string; color: string }[]
  viewCount: number
}

type Result = {
  data: PostDetail | null
  /** 글을 불러오지 못했을 때 (없는 글 포함) */
  isError: boolean
}

type Loaded = {
  slug: string
  data: PostDetail | null
  isError: boolean
}

const usePostQuery = (): Result => {
  const { slug } = useParams<{ slug: string }>()
  const [loaded, setLoaded] = useState<Loaded | null>(null)

  useEffect(() => {
    if (!slug) return
    let cancelled = false
    apiFetch<PostDetailApiResponse>(`/posts/${slug}`)
      .then((res) => {
        if (cancelled) return
        setLoaded({
          slug,
          isError: false,
          data: {
            id: res.notionPageId,
            slug: res.notionPageId,
            title: res.title,
            date: { start_date: res.publishedDate },
            createdTime: res.publishedDate,
            category: res.category ? [res.category.name] : undefined,
            categoryId: res.category?.notionOptionId,
            categoryColor: res.category?.color,
            tags: res.tags.map((t) => t.name),
            tagIds: res.tags.map((t) => t.notionOptionId),
            type: ['Post'],
            status: ['Public'],
            fullWidth: false,
            viewCount: res.viewCount,
            recordMap: res.content,
          },
        })
      })
      .catch(() => {
        if (!cancelled) setLoaded({ slug, data: null, isError: true })
      })
    return () => {
      cancelled = true
    }
  }, [slug])

  // 다른 글로 이동하는 동안 이전 글을 보여 주지 않는다.
  if (!loaded || loaded.slug !== slug) return { data: null, isError: false }
  return { data: loaded.data, isError: loaded.isError }
}

export default usePostQuery
