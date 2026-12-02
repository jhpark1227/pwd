import styled from 'styled-components'
import { respondMobile, respondTablet } from 'src/styles'

/** 상세 화면의 가운데 본문 컬럼 (데스크톱 720, 태블릿 640, 모바일 좌우 16). */
const Article = styled.article`
  display: flex;
  flex-direction: column;
  gap: 40px;
  width: 100%;
  max-width: 720px;
  margin: 0 auto;
  padding: 56px 0 96px;

  ${respondTablet} {
    max-width: 640px;
  }

  ${respondMobile} {
    gap: 28px;
    padding: 24px 16px 64px;
  }
`

export default Article
