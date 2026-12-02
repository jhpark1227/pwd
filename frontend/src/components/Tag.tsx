import { Link } from 'react-router-dom'
import styled, { css } from 'styled-components'

type Props = {
  children: string
  id?: string
  /** true면 링크 없이 칩만 보여 준다 (글 행처럼 이미 링크 안에 있을 때). */
  readOnly?: boolean
  /** 주면 링크 대신 같은 모양의 버튼으로 보여 준다 (글 행의 +N). */
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void
  'aria-label'?: string
}

const Tag = ({ children, id, readOnly = false, onClick, 'aria-label': ariaLabel }: Props) => {
  const label = children

  if (onClick) {
    return (
      <StyledButton type="button" onClick={onClick} aria-label={ariaLabel}>
        {label}
      </StyledButton>
    )
  }

  if (readOnly || !id) {
    return <StyledSpan>{label}</StyledSpan>
  }

  return <StyledLink to={`/?tag=${id}`}>{label}</StyledLink>
}

export default Tag

const chip = css`
  display: inline-flex;
  align-items: center;
  padding: 4px 10px;
  border-radius: 8px;
  background-color: ${({ theme }) => theme.colors.chip};
  font-size: 13px;
  font-weight: 500;
  line-height: 1.2;
  color: ${({ theme }) => theme.colors.body};
  white-space: nowrap;
  text-decoration: none;

  &[href]:hover,
  &:is(button):hover {
    background-color: ${({ theme }) => theme.colors.line};
  }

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

const StyledButton = styled.button`
  ${chip}
  border: none;
  font-family: inherit;
  cursor: pointer;
`
