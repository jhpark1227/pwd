import usePostQuery from 'src/hooks/usePostQuery'
import NotFound from 'src/routes/NotFound'
import PageDetail from './PageDetail'
import PostDetail from './PostDetail'
import useMermaidEffect from './hooks/useMermaidEffect'

const Detail = () => {
  const { data, isError } = usePostQuery()
  useMermaidEffect()

  if (isError) return <NotFound />
  if (!data) return null

  return data.type[0] === 'Page' ? <PageDetail data={data} /> : <PostDetail data={data} />
}

export default Detail
