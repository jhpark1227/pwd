import { useNavigate } from 'react-router-dom'
import styled from 'styled-components'
import { respondMobile } from 'src/styles'

type Props = {
  children?: React.ReactNode
}

/** 본문 아래 — (공유하기 등) → 구분선 → 목록으로 / 맨 위로 */
const ArticleFooter = ({ children }: Props) => {
  const navigate = useNavigate()

  return (
    <StyledFooter>
      {children}
      <hr className="divider" />
      <div className="actions">
        <button type="button" onClick={() => navigate('/')}>
          ← 목록으로
        </button>
        <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          ↑ 맨 위로
        </button>
      </div>
    </StyledFooter>
  )
}

export default ArticleFooter

const StyledFooter = styled.footer`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 24px;
  padding-top: 16px;

  .divider {
    width: 100%;
    height: 1px;
    margin: 0;
    border: none;
    background-color: ${({ theme }) => theme.colors.line};
  }

  .actions {
    display: flex;
    justify-content: space-between;
    width: 100%;

    button {
      padding: 0;
      border: none;
      background: none;
      font: inherit;
      font-size: 15px;
      font-weight: 500;
      line-height: 1.2;
      color: ${({ theme }) => theme.colors.sub};
      cursor: pointer;

      &:hover {
        color: ${({ theme }) => theme.colors.ink};
      }

      &:focus-visible {
        outline: 2px solid ${({ theme }) => theme.colors.blue};
        outline-offset: 2px;
        border-radius: 4px;
      }
    }
  }

  ${respondMobile} {
    padding-top: 8px;
  }
`
