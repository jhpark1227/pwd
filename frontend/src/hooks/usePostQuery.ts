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

const usePostQuery = (): PostDetail | null => {
  const { slug } = useParams<{ slug: string }>()
  const [data, setData] = useState<PostDetail | null>(null)

  useEffect(() => {
    if (!slug) return
    apiFetch<PostDetailApiResponse>(`/posts/${slug}`).then((res) => {
      setData({
        id: res.notionPageId,
        slug: res.notionPageId,
        title: res.title,
        date: { start_date: res.publishedDate },
        createdTime: res.publishedDate,
        category: res.category ? [res.category.name] : undefined,
        categoryId: res.category?.notionOptionId,
        tags: res.tags.map((t) => t.name),
        tagIds: res.tags.map((t) => t.notionOptionId),
        type: ['Post'],
        status: ['Public'],
        fullWidth: false,
        viewCount: res.viewCount,
        recordMap: res.content,
      })
    })
  }, [slug])

  return data
}

export default usePostQuery
