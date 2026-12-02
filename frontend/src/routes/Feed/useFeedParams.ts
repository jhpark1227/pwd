import { useCallback } from 'react'
import { useSearchParams } from 'react-router-dom'

/**
 * 목록 화면의 URL 파라미터(category, tag, page)를 읽고 바꾼다.
 * page는 사용자가 보는 1부터의 번호이고, API는 0부터이므로 여기서 변환한다.
 */
const useFeedParams = () => {
  const [searchParams, setSearchParams] = useSearchParams()

  const categoryId = searchParams.get('category') ?? ''
  const tagId = searchParams.get('tag') ?? ''
  const parsedPage = Number(searchParams.get('page'))
  const page = Number.isInteger(parsedPage) && parsedPage > 1 ? parsedPage - 1 : 0

  const update = useCallback(
    (fn: (next: URLSearchParams) => void) => {
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev)
        fn(next)
        return next
      })
    },
    [setSearchParams]
  )

  const selectCategory = (id: string) =>
    update((next) => {
      if (id) next.set('category', id)
      else next.delete('category')
      next.delete('page')
    })

  const toggleTag = (id: string) =>
    update((next) => {
      if (tagId === id) next.delete('tag')
      else next.set('tag', id)
      next.delete('page')
    })

  const resetFilters = () =>
    update((next) => {
      next.delete('category')
      next.delete('tag')
      next.delete('page')
    })

  const goToPage = (p: number) =>
    update((next) => {
      if (p <= 0) next.delete('page')
      else next.set('page', String(p + 1))
    })

  return { categoryId, tagId, page, selectCategory, toggleTag, resetFilters, goToPage }
}

export default useFeedParams
