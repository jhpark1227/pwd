import styled from 'styled-components'
import usePostsQuery from 'src/hooks/usePostsQuery'
import useFeedParams from '../useFeedParams'
import ListState from './ListState'
import Pagination from './Pagination'
import PostRow from './PostRow'
import Skeleton from './Skeleton'

const PostList = () => {
  const { categoryId, tagId, page, resetFilters, goToPage } = useFeedParams()
  const { data, totalPages, isLoading, isError, refetch } = usePostsQuery({
    categoryId: categoryId || undefined,
    tagId: tagId || undefined,
    page,
  })

  const handlePageChange = (next: number) => {
    goToPage(next)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (isError) {
    return (
      <ListState
        title="글을 불러오지 못했어요"
        description="잠시 후 다시 시도해 주세요."
        actionLabel="다시 시도"
        onAction={refetch}
      />
    )
  }

  if (isLoading && data.length === 0) return <Skeleton />

  if (data.length === 0) {
    return (
      <ListState
        title="조건에 맞는 글이 없어요"
        description="필터를 바꾸거나 초기화해 보세요."
        actionLabel="필터 초기화"
        onAction={resetFilters}
      />
    )
  }

  return (
    <StyledList aria-busy={isLoading}>
      <ul className="rows">
        {data.map((post) => (
          <li key={post.id}>
            <PostRow post={post} />
          </li>
        ))}
      </ul>
      {totalPages > 1 && (
        <Pagination current={page} totalPages={totalPages} onChange={handlePageChange} />
      )}
    </StyledList>
  )
}

export default PostList

const StyledList = styled.div`
  .rows {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  &[aria-busy='true'] .rows {
    opacity: 0.6;
    transition: opacity 0.15s ease;
  }
`
