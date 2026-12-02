import { useCallback, useEffect, useState } from 'react'
import { apiFetch, type PageResponse } from 'src/libs/api'
import { mapPostResponse, type PostResponse } from 'src/libs/api/mappers'
import type { TPost } from 'src/types'

type Params = {
  categoryId?: string
  tagId?: string
  page: number
}

type Result = {
  data: TPost[]
  totalPages: number
  isLoading: boolean
  isError: boolean
  refetch: () => void
}

type Loaded = {
  query: string
  attempt: number
  data: TPost[]
  totalPages: number
  isError: boolean
}

// 정렬은 최신순만 쓴다.
const buildQuery = ({ categoryId, tagId, page }: Params): string => {
  const params = new URLSearchParams({
    page: String(page),
    size: '5',
    sort: 'PUBLISHED_DATE',
    direction: 'DESC',
  })
  if (categoryId) params.set('categoryId', categoryId)
  if (tagId) params.set('tagIds', tagId)
  return params.toString()
}

const usePostsQuery = (params: Params): Result => {
  const query = buildQuery(params)
  const [attempt, setAttempt] = useState(0)
  const [loaded, setLoaded] = useState<Loaded | null>(null)

  useEffect(() => {
    let cancelled = false

    apiFetch<PageResponse<PostResponse>>(`/posts?${query}`)
      .then((res) => {
        if (cancelled) return
        setLoaded({
          query,
          attempt,
          data: res.content.map(mapPostResponse),
          totalPages: res.totalPages,
          isError: false,
        })
      })
      .catch(() => {
        if (cancelled) return
        setLoaded({ query, attempt, data: [], totalPages: 0, isError: true })
      })

    return () => {
      cancelled = true
    }
  }, [query, attempt])

  const refetch = useCallback(() => setAttempt((n) => n + 1), [])

  if (loaded === null) {
    return { data: [], totalPages: 0, isLoading: true, isError: false, refetch }
  }

  const isLoading = loaded.query !== query || loaded.attempt !== attempt

  // Keep the previous results on screen while the current query is in flight,
  // so paging/filtering doesn't blank out the list.
  return {
    data: loaded.data,
    totalPages: loaded.totalPages,
    isLoading,
    isError: !isLoading && loaded.isError,
    refetch,
  }
}

export default usePostsQuery
