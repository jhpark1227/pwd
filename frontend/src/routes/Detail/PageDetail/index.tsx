import styled from 'styled-components'
import { respondMobile, respondTablet } from 'src/styles'
import type { PostDetail } from 'src/types'
import Article from '../components/Article'
import ArticleFooter from '../components/ArticleFooter'
import NotionRenderer from '../components/NotionRenderer'

type Props = {
  data: PostDetail
}

/** Page 타입 — 제목과 본문만. 카테고리·날짜·태그·공유 버튼은 없다. */
const PageDetail = ({ data }: Props) => {
  return (
    <Article>
      <StyledTitle>{data.title}</StyledTitle>
      <NotionRenderer recordMap={data.recordMap} rootPageId={data.id} />
      <ArticleFooter />
    </Article>
  )
}

export default PageDetail

const StyledTitle = styled.h1`
  margin: 0;
  font-size: 40px;
  font-weight: 800;
  line-height: 1.35;
  color: ${({ theme }) => theme.colors.ink};
  word-break: keep-all;
  overflow-wrap: anywhere;

  ${respondTablet} {
    font-size: 34px;
  }

  ${respondMobile} {
    font-size: 28px;
  }
`
