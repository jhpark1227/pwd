import { Link } from 'react-router-dom'
import { CONFIG } from 'src/config'
import { formatDate } from 'src/libs/utils'
import Tag from 'src/components/Tag'
import type { TPost } from 'src/types'
import Category from 'src/components/Category'
import ViewCount from 'src/components/ViewCount'
import styled from 'styled-components'

type Props = {
  data: TPost
}

const PostCard: React.FC<Props> = ({ data }) => {
  const category = (data.category && data.category?.[0]) || undefined

  return (
    <StyledWrapper to={`/${data.slug}`}>
      <article>
        {category && (
          <div className="category">
            <Category>{category}</Category>
          </div>
        )}
        {data.thumbnail && (
          <div className="thumbnail">
            <img
              src={data.thumbnail}
              alt={data.title}
              style={{ objectFit: 'cover', position: 'absolute', inset: 0, width: '100%', height: '100%' }}
            />
          </div>
        )}
        <div
          data-thumb={!!data.thumbnail}
          data-category={!!category}
          className="content"
        >
          <header className="top">
            <h2>{data.title}</h2>
          </header>
          <div className="meta">
            <div className="date">
              {formatDate(
                data?.date?.start_date || data.createdTime,
                CONFIG.lang
              )}
            </div>
            {data.viewCount !== undefined && (
              <>
                <span className="hr" />
                <ViewCount count={data.viewCount} />
              </>
            )}
          </div>
          <div className="summary">
            <p>{data.summary}</p>
          </div>
          <div className="tags">
            {data.tags &&
              data.tags.map((tag: string, idx: number) => (
                <Tag key={idx}>{tag}</Tag>
              ))}
          </div>
        </div>
      </article>
    </StyledWrapper>
  )
}

export default PostCard

const StyledWrapper = styled(Link)`
  all: unset;
  display: block;
  cursor: pointer;

  article {
    overflow: hidden;
    position: relative;
    margin-bottom: 1.5rem;
    border-radius: 1rem;
    background-color: ${({ theme }) =>
      theme.scheme === 'light' ? 'white' : theme.colors.gray4};
    transition-property: box-shadow;
    transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    transition-duration: 300ms;

    @media (min-width: 768px) {
      margin-bottom: 2rem;
    }

    &:hover {
      box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1),
        0 4px 6px -2px rgba(0, 0, 0, 0.05);
    }

    > .category {
      position: absolute;
      top: 1rem;
      left: 1rem;
      z-index: 10;
    }

    > .thumbnail {
      position: relative;
      width: 100%;
      background-color: ${({ theme }) => theme.colors.gray2};
      padding-bottom: 66%;

      @media (min-width: 1024px) {
        padding-bottom: 50%;
      }
    }

    > .content {
      padding: 1rem;

      &[data-thumb='false'] {
        padding-top: 3.5rem;
      }
      &[data-category='false'] {
        padding-top: 1.5rem;
      }

      > .top {
        display: flex;
        flex-direction: column;
        justify-content: space-between;

        @media (min-width: 768px) {
          flex-direction: row;
          align-items: baseline;
        }

        h2 {
          margin: 0 0 0.5rem;
          font-size: 1.125rem;
          line-height: 1.75rem;
          font-weight: 500;
          cursor: pointer;

          @media (min-width: 768px) {
            font-size: 1.25rem;
            line-height: 1.75rem;
          }
        }
      }

      > .meta {
        display: flex;
        margin-bottom: 1rem;
        gap: 0.5rem;
        align-items: center;
        font-size: 0.875rem;
        line-height: 1.25rem;
        color: ${({ theme }) => theme.colors.gray10};

        .hr {
          margin-top: 0.25rem;
          margin-bottom: 0.25rem;
          align-self: stretch;
          width: 1px;
          background-color: ${({ theme }) => theme.colors.gray8};
        }
      }

      > .summary {
        margin-bottom: 1rem;

        p {
          display: none;
          margin: 0;
          line-height: 2rem;
          color: ${({ theme }) => theme.colors.gray11};

          @media (min-width: 768px) {
            display: block;
          }
        }
      }

      > .tags {
        display: flex;
        gap: 0.5rem;
        flex-wrap: wrap;
      }
    }
  }
`
