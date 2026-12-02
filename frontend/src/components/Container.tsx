import styled from 'styled-components'
import { respondMobile, respondTablet } from 'src/styles'

/** 헤더·본문·푸터가 같은 좌우 선에 맞도록 쓰는 1076px 컨테이너. */
const Container = styled.div`
  width: 100%;
  max-width: ${({ theme }) => theme.variables.containerWidth}px;
  margin: 0 auto;

  ${respondTablet} {
    max-width: none;
    padding: 0 32px;
  }

  ${respondMobile} {
    padding: 0 16px;
  }
`

export default Container
