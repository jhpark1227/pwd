import React from 'react'
import PostCard from './PostCard'
import usePostsQuery from 'src/hooks/usePostsQuery'
import { useSearchParams } from 'react-router-dom'
import styled from 'styled-components'

const PostList: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams()

  const categoryId = searchParams.get('category') ?? undefined
  const tagId = searchParams.get('tag') ?? undefined
  const order = searchParams.get('order') ?? 'desc'
  const direction = order === 'asc' ? 'ASC' : 'DESC'

  // The URL uses 1-based page numbers (matching what the user sees), while the
  // query API is 0-based, so we convert between them here.
  const parsedPage = Number(searchParams.get('page'))
  const currentPage =
    Number.isInteger(parsedPage) && parsedPage > 1 ? parsedPage - 1 : 0

  const { data, totalPages, isLoading } = usePostsQuery({
    categoryId,
    tagId,
    direction,
    page: currentPage,
  })

  const scrollToSearch = () => {
    document
      .getElementById('feed-search-anchor')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handlePageChange = (page: number) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev)
      if (page <= 0) {
        next.delete('page')
      } else {
        next.set('page', String(page + 1))
      }
      return next
    })
    scrollToSearch()
  }

  return (
    <div style={{ marginTop: '0.5rem', marginBottom: '0.5rem' }}>
      {!isLoading && !data.length && (
        <p style={{ color: 'var(--gray-500)' }}>Nothing! 😺</p>
      )}
      {data.map((post) => (
        <PostCard key={post.id} data={post} />
      ))}
      {totalPages > 1 && (
        <StyledPagination>
          <button
            onClick={() => handlePageChange(Math.max(currentPage - 1, 0))}
            disabled={currentPage === 0}
          >
            &lsaquo;
          </button>
          {Array.from({ length: totalPages }, (_, i) => i).map((page) => (
            <button
              key={page}
              onClick={() => handlePageChange(page)}
              data-active={page === currentPage}
            >
              {page + 1}
            </button>
          ))}
          <button
            onClick={() =>
              handlePageChange(Math.min(currentPage + 1, totalPages - 1))
            }
            disabled={currentPage === totalPages - 1}
          >
            &rsaquo;
          </button>
        </StyledPagination>
      )}
    </div>
  )
}

export default PostList

const StyledPagination = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.25rem;
  margin: 1rem 0 1.5rem;

  button {
    all: unset;
    cursor: pointer;
    width: 2rem;
    height: 2rem;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 0.5rem;
    font-size: 0.875rem;
    color: ${({ theme }) => theme.colors.gray11};
    transition: background-color 150ms ease;

    &:hover:not(:disabled) {
      background-color: ${({ theme }) => theme.colors.gray3};
    }

    &:disabled {
      opacity: 0.3;
      cursor: default;
    }

    &[data-active='true'] {
      background-color: ${({ theme }) => theme.colors.gray4};
      font-weight: 600;
      color: ${({ theme }) => theme.colors.gray12};
    }
  }
`
