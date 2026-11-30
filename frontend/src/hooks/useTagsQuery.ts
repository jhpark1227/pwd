import { useEffect, useState } from 'react'
import { apiFetch } from 'src/libs/api'

export type TagItem = {
  tagId: string
  name: string
  color: string
  sortOrder: number
}

type Result = {
  data: TagItem[]
  isLoading: boolean
}

export const useTagsQuery = (): Result => {
  const [data, setData] = useState<TagItem[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    apiFetch<TagItem[]>('/tags')
      .then((tags) => {
        const sorted = [...tags].sort((a, b) => a.sortOrder - b.sortOrder)
        setData(sorted)
      })
      .finally(() => setIsLoading(false))
  }, [])

  return { data, isLoading }
}
