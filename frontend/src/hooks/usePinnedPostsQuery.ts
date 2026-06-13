import { useEffect, useState } from 'react'
import { apiFetch } from 'src/libs/api'
import { mapPostResponse, type PostResponse } from 'src/libs/api/mappers'
import type { TPost } from 'src/types'

type Result = {
  data: TPost[]
  isLoading: boolean
}

export const usePinnedPostsQuery = (): Result => {
  const [data, setData] = useState<TPost[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    apiFetch<PostResponse[]>('/posts/pinned')
      .then((posts) => setData(posts.map(mapPostResponse)))
      .finally(() => setIsLoading(false))
  }, [])

  return { data, isLoading }
}
