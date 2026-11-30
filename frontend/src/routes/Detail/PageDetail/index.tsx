import React from 'react'
import styled from 'styled-components'
import NotionRenderer from '../components/NotionRenderer'
import type { PostDetail } from 'src/types'

type Props = {
  data: PostDetail
}

const PageDetail: React.FC<Props> = ({ data }) => {
  return (
    <StyledWrapper>
      <NotionRenderer recordMap={data.recordMap} rootPageId={data.id} />
    </StyledWrapper>
  )
}

export default PageDetail

const StyledWrapper = styled.div`
  margin: 0 auto;
  max-width: 56rem;
`
