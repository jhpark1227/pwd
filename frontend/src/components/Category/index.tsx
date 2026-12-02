import { Link } from 'react-router-dom'
import styled, { css } from 'styled-components'
import { getCategoryColor } from 'src/styles'

type Props = {
  children: string
  id?: string
  /** 글 응답의 Notion 색 이름 (예: blue) */
  color?: string
  /** true면 링크 없이 칩만 보여 준다 (글 행처럼 이미 링크 안에 있을 때). */
  readOnly?: boolean
}

const Category = ({ children, id, color, readOnly = false }: Props) => {
  const { text, bg } = getCategoryColor(color)
  const style = { color: text, backgroundColor: bg }

  if (readOnly || !id) {
    return <StyledSpan style={style}>{children}</StyledSpan>
  }

  return (
    <StyledLink to={`/?category=${id}`} style={style}>
      {children}
    </StyledLink>
  )
}

export default Category

const chip = css`
  display: inline-flex;
  align-items: center;
  padding: 4px 10px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
  line-height: 1.2;
  white-space: nowrap;
  text-decoration: none;

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.blue};
    outline-offset: 2px;
  }
`

const StyledSpan = styled.span`
  ${chip}
`

const StyledLink = styled(Link)`
  ${chip}
`
