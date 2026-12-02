import styled from 'styled-components'
import Category from 'src/components/Category'
import ViewCount from 'src/components/ViewCount'
import { formatDate } from 'src/libs/utils'
import { respondMobile, respondTablet } from 'src/styles'
import type { TPost } from 'src/types'

type Props = {
  data: TPost
}

/** 카테고리 칩 → 제목 → 날짜 · 조회 수. 작성자·태그는 보여 주지 않는다. */
const PostHeader = ({ data }: Props) => {
  const category = data.category?.[0]

  return (
    <StyledHeader>
      {category && (
        <Category
          id={data.categoryId}
          color={data.categoryColor}
          readOnly={data.status?.[0] === 'PublicOnDetail'}
        >
          {category}
        </Category>
      )}
      <h1 className="title">{data.title}</h1>
      <div className="meta">
        <time dateTime={data.date.start_date}>
          {formatDate(data.date.start_date || data.createdTime)}
        </time>
        {data.viewCount !== undefined && (
          <>
            <span className="sep" aria-hidden="true" />
            <ViewCount count={data.viewCount} />
          </>
        )}
      </div>
    </StyledHeader>
  )
}

export default PostHeader

const StyledHeader = styled.header`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 18px;

  .title {
    margin: 0;
    font-size: 40px;
    font-weight: 800;
    line-height: 1.35;
    color: ${({ theme }) => theme.colors.ink};
    word-break: keep-all;
    overflow-wrap: anywhere;
  }

  .meta {
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 15px;
    line-height: 1.2;
    color: ${({ theme }) => theme.colors.sub};

    .sep {
      width: 1px;
      height: 12px;
      background-color: ${({ theme }) => theme.colors.line};
    }
  }

  ${respondTablet} {
    .title {
      font-size: 34px;
    }
  }

  ${respondMobile} {
    gap: 14px;

    .title {
      font-size: 28px;
    }
  }
`
