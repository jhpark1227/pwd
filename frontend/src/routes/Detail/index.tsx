import useMermaidEffect from './hooks/useMermaidEffect'
import PostDetail from './PostDetail'
import PageDetail from './PageDetail'
import styled from 'styled-components'
import usePostQuery from 'src/hooks/usePostQuery'

const Detail: React.FC = () => {
  const data = usePostQuery()
  useMermaidEffect()

  if (!data) return null

  return (
    <StyledWrapper data-type={data.type[0]}>
      {data.type[0] === 'Page' && <PageDetail data={data} />}
      {data.type[0] !== 'Page' && <PostDetail data={data} />}
    </StyledWrapper>
  )
}

export default Detail

const StyledWrapper = styled.div`
  padding: 2rem 0;

  &[data-type='Paper'] {
    padding: 40px 0;
  }

  code[class*='language-mermaid'],
  pre[class*='language-mermaid'] {
    background-color: ${({ theme }) => theme.colors.gray5};
  }
`
