import { useEffect, useState } from 'react'
import { apiFetch, type SpringPage } from 'src/libs/api'
import { mapPostResponse, type PostResponse } from 'src/libs/api/mappers'
import type { TPost } from 'src/types'

type Params = {
  categoryId?: string
  tagId?: string
  direction: 'ASC' | 'DESC'
  page: number
}

type Result = {
  data: TPost[]
  totalPages: number
  isLoading: boolean
}

const usePostsQuery = ({ categoryId, tagId, direction, page }: Params): Result => {
  const [data, setData] = useState<TPost[]>([])
  const [totalPages, setTotalPages] = useState(0)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    setIsLoading(true)
    const params = new URLSearchParams({
      page: String(page),
      size: '5',
      sort: 'publishedDate',
      direction,
    })
    if (categoryId) params.set('categoryId', categoryId)
    if (tagId) params.set('tagIds', tagId)

    apiFetch<SpringPage<PostResponse>>(`/posts?${params.toString()}`)
      .then((res) => {
        setData(res.content.map(mapPostResponse))
        setTotalPages(res.totalPages)
      })
      .finally(() => setIsLoading(false))
  }, [categoryId, tagId, direction, page])

  return { data, totalPages, isLoading }
}

export default usePostsQuery
