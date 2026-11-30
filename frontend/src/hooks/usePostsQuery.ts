import { useEffect, useState } from 'react'
import { apiFetch, type PageResponse } from 'src/libs/api'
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

type Loaded = {
  query: string
  data: TPost[]
  totalPages: number
}

const buildQuery = ({ categoryId, tagId, direction, page }: Params): string => {
  const params = new URLSearchParams({
    page: String(page),
    size: '5',
    sort: 'PUBLISHED_DATE',
    direction,
  })
  if (categoryId) params.set('categoryId', categoryId)
  if (tagId) params.set('tagIds', tagId)
  return params.toString()
}

const usePostsQuery = (params: Params): Result => {
  const query = buildQuery(params)
  const [loaded, setLoaded] = useState<Loaded | null>(null)

  useEffect(() => {
    let cancelled = false

    apiFetch<PageResponse<PostResponse>>(`/posts?${query}`).then((res) => {
      if (cancelled) return
      setLoaded({
        query,
        data: res.content.map(mapPostResponse),
        totalPages: res.totalPages,
      })
    })

    return () => {
      cancelled = true
    }
  }, [query])

  if (loaded === null) {
    return { data: [], totalPages: 0, isLoading: true }
  }

  // Keep the previous results on screen while the current query is in flight,
  // so paging/filtering doesn't blank out the list.
  return {
    data: loaded.data,
    totalPages: loaded.totalPages,
    isLoading: loaded.query !== query,
  }
}

export default usePostsQuery
