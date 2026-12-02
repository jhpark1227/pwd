import styled from 'styled-components'
import Tag from 'src/components/Tag'
import { respondMobile } from 'src/styles'
import type { PostDetail as PostDetailType } from 'src/types'
import Article from '../components/Article'
import ArticleFooter from '../components/ArticleFooter'
import NotionRenderer from '../components/NotionRenderer'
import PostHeader from './PostHeader'
import ShareButton from './ShareButton'

type Props = {
  data: PostDetailType
}

const PostDetail = ({ data }: Props) => {
  return (
    <Article>
      <PostHeader data={data} />
      {data.thumbnail && <StyledThumbnail src={data.thumbnail} alt="" />}
      <NotionRenderer recordMap={data.recordMap} rootPageId={data.id} />
      {data.tags && data.tags.length > 0 && (
        <StyledTags>
          {data.tags.map((tag, i) => (
            <Tag key={tag} id={data.tagIds?.[i]}>
              {tag}
            </Tag>
          ))}
        </StyledTags>
      )}
      <ArticleFooter>
        <ShareButton />
      </ArticleFooter>
    </Article>
  )
}

export default PostDetail

const StyledThumbnail = styled.img`
  width: 100%;
  height: 360px;
  border-radius: 24px;
  object-fit: cover;
  background-color: ${({ theme }) => theme.colors.chip};

  ${respondMobile} {
    height: 200px;
  }
`

const StyledTags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  padding-top: 4px;
`
