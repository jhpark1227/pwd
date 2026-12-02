import { useState } from 'react'
import { Link } from 'react-router-dom'
import styled from 'styled-components'
import Category from 'src/components/Category'
import Tag from 'src/components/Tag'
import { formatDate } from 'src/libs/utils'
import { respondMobile } from 'src/styles'
import type { TPost } from 'src/types'

type Props = {
  post: TPost
}

const MAX_TAGS = 2

const PostRow = ({ post }: Props) => {
  const [showAllTags, setShowAllTags] = useState(false)
  const category = post.category?.[0]
  const allTags = post.tags ?? []
  const tags = showAllTags ? allTags : allTags.slice(0, MAX_TAGS)
  const hiddenCount = allTags.length - tags.length

  return (
    <StyledRow to={`/${post.slug}`}>
      <div className="text">
        {(category || allTags.length > 0) && (
          <div className="meta">
            {category && (
              <Category color={post.categoryColor} readOnly>
                {category}
              </Category>
            )}
            {tags.map((tag) => (
              <Tag key={tag} readOnly>
                {tag}
              </Tag>
            ))}
            {hiddenCount > 0 && (
              <Tag
                aria-label={`태그 ${hiddenCount}개 더 보기`}
                onClick={(e) => {
                  // 글 행 전체가 링크라서, 버튼을 눌러도 글로 이동하지 않게 막는다.
                  e.preventDefault()
                  e.stopPropagation()
                  setShowAllTags(true)
                }}
              >
                {`+${hiddenCount}`}
              </Tag>
            )}
          </div>
        )}
        <h2 className="title">{post.title}</h2>
        {post.summary && <p className="summary">{post.summary}</p>}
        <time className="date" dateTime={post.date.start_date}>
          {formatDate(post.date.start_date || post.createdTime)}
        </time>
      </div>
      {post.thumbnail && (
        <img className="thumbnail" src={post.thumbnail} alt="" loading="lazy" />
      )}
    </StyledRow>
  )
}

export default PostRow

const StyledRow = styled(Link)`
  display: flex;
  align-items: center;
  gap: 28px;
  padding: 28px 0;
  border-radius: 16px;
  text-decoration: none;
  color: inherit;

  .text {
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 10px;
    min-width: 0;
  }

  .meta {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  .title {
    margin: 0;
    font-size: 20px;
    font-weight: 700;
    line-height: 1.45;
    color: ${({ theme }) => theme.colors.ink};
    word-break: keep-all;
    overflow-wrap: anywhere;
    transition: color 0.15s ease;
  }

  .summary {
    display: -webkit-box;
    margin: 0;
    overflow: hidden;
    font-size: 17px;
    line-height: 1.6;
    color: ${({ theme }) => theme.colors.body};
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
  }

  .date {
    font-size: 14px;
    line-height: 1.2;
    color: ${({ theme }) => theme.colors.sub};
  }

  .thumbnail {
    flex: none;
    width: 200px;
    height: 130px;
    border-radius: 16px;
    object-fit: cover;
    background-color: ${({ theme }) => theme.colors.chip};
  }

  &:hover .title {
    color: ${({ theme }) => theme.colors.blue};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.blue};
    outline-offset: 4px;
  }

  ${respondMobile} {
    gap: 16px;
    padding: 20px 0;

    .text {
      gap: 8px;
    }

    .meta {
      gap: 6px;
    }

    .title {
      font-size: 19px;
    }

    .summary {
      display: none;
    }

    .date {
      font-size: 13px;
    }

    .thumbnail {
      width: 88px;
      height: 88px;
      border-radius: 14px;
    }
  }
`
