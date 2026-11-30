import styled from 'styled-components'
import { useSearchParams } from 'react-router-dom'
import React from 'react'
import { Emoji } from 'src/components/Emoji'
import type { TagItem } from 'src/hooks/useTagsQuery'

type Props = {
  tags: TagItem[]
}

const TagList: React.FC<Props> = ({ tags }) => {
  const [searchParams, setSearchParams] = useSearchParams()
  const currentTagId = searchParams.get('tag') ?? ''

  const handleClickTag = (tagId: string) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev)
      if (currentTagId === tagId) {
        next.delete('tag')
      } else {
        next.set('tag', tagId)
      }
      next.delete('page')
      return next
    })
  }

  return (
    <StyledWrapper>
      <div className="top">
        <Emoji>🏷️</Emoji> Tags
      </div>
      <div className="list">
        {tags.map((tag) => (
          <a
            key={tag.tagId}
            data-active={tag.tagId === currentTagId}
            onClick={() => handleClickTag(tag.tagId)}
          >
            {tag.name}
          </a>
        ))}
      </div>
    </StyledWrapper>
  )
}

export default TagList

const StyledWrapper = styled.div`
  .top {
    display: none;
    padding: 0.25rem;
    margin-bottom: 0.75rem;

    @media (min-width: 1024px) {
      display: block;
    }
  }

  .list {
    display: flex;
    margin-bottom: 1.5rem;
    gap: 0.25rem;
    overflow: scroll;
    scrollbar-width: none;
    -ms-overflow-style: none;

    &::-webkit-scrollbar {
      width: 0;
      height: 0;
    }

    @media (min-width: 1024px) {
      display: block;
      overflow: visible;
    }

    a {
      display: block;
      padding: 0.25rem 1rem;
      margin-top: 0.25rem;
      margin-bottom: 0.25rem;
      border-radius: 0.75rem;
      font-size: 0.875rem;
      line-height: 1.25rem;
      color: ${({ theme }) => theme.colors.gray10};
      flex-shrink: 0;
      cursor: pointer;

      &:hover {
        background-color: ${({ theme }) => theme.colors.gray4};
      }

      &[data-active='true'] {
        color: ${({ theme }) => theme.colors.gray12};
        background-color: ${({ theme }) => theme.colors.gray4};
      }
    }
  }
`
