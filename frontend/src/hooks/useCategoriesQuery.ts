import { useEffect, useState } from 'react'
import { DEFAULT_CATEGORY } from 'src/constants'
import { apiFetch } from 'src/libs/api'

export type CategoryItem = {
  id: string
  name: string
  postCount: number
}

type ApiResponse = {
  id: string
  name: string
  postCount: number
}

type Result = {
  data: CategoryItem[]
  isLoading: boolean
}

export const useCategoriesQuery = (): Result => {
  const [data, setData] = useState<CategoryItem[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    apiFetch<ApiResponse[]>('/categories')
      .then((categories) => {
        const total = categories.reduce((sum, c) => sum + c.postCount, 0)
        setData([
          { id: '', name: DEFAULT_CATEGORY, postCount: total },
          ...categories,
        ])
      })
      .finally(() => setIsLoading(false))
  }, [])

  return { data, isLoading }
}
