import styled from 'styled-components'
import { respondMobile } from 'src/styles'

type Props = {
  title: string
  description: string
  actionLabel: string
  onAction: () => void
}

/** 빈 목록·에러 화면 — 제목, 설명, 버튼 하나. */
const ListState = ({ title, description, actionLabel, onAction }: Props) => {
  return (
    <StyledState role="status">
      <h2 className="title">{title}</h2>
      <p className="description">{description}</p>
      <button type="button" className="action" onClick={onAction}>
        {actionLabel}
      </button>
    </StyledState>
  )
}

export default ListState

const StyledState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  padding: 120px 0;
  text-align: center;

  .title {
    margin: 0;
    font-size: 24px;
    font-weight: 800;
    line-height: 1.4;
    color: ${({ theme }) => theme.colors.ink};
  }

  .description {
    margin: 0;
    font-size: 16px;
    line-height: 1.5;
    color: ${({ theme }) => theme.colors.body};
  }

  .action {
    margin-top: 14px;
    padding: 12px 22px;
    border: 1px solid ${({ theme }) => theme.colors.border};
    border-radius: 14px;
    background-color: ${({ theme }) => theme.colors.white};
    font: inherit;
    font-size: 16px;
    font-weight: 600;
    line-height: 1.2;
    color: ${({ theme }) => theme.colors.strong};
    cursor: pointer;

    &:hover {
      background-color: ${({ theme }) => theme.colors.panel};
      border-color: ${({ theme }) => theme.colors.icon};
    }

    &:active {
      background-color: ${({ theme }) => theme.colors.chip};
    }

    &:focus-visible {
      outline: 2px solid ${({ theme }) => theme.colors.blue};
      outline-offset: 2px;
    }
  }

  ${respondMobile} {
    gap: 10px;
    padding: 72px 0;

    .title {
      font-size: 20px;
    }

    .description {
      font-size: 14px;
    }

    .action {
      margin-top: 10px;
    }
  }
`
