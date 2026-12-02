import { Link } from 'react-router-dom'
import styled from 'styled-components'
import { respondMobile } from 'src/styles'

type Props = {
  title: string
  description: string
}

/** News 공사 중, 404처럼 제목·설명·"블로그로 돌아가기"만 있는 화면. */
const MessageScreen = ({ title, description }: Props) => {
  return (
    <StyledWrapper>
      <h1 className="title">{title}</h1>
      <p className="description">{description}</p>
      <Link to="/" className="back">
        ← 블로그로 돌아가기
      </Link>
    </StyledWrapper>
  )
}

export default MessageScreen

const StyledWrapper = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  max-width: 640px;
  margin: 0 auto;
  padding: 160px 0 200px;
  text-align: center;

  .title {
    margin: 0;
    font-size: 38px;
    font-weight: 800;
    line-height: 1.35;
    color: ${({ theme }) => theme.colors.ink};
  }

  .description {
    margin: 0;
    font-size: 18px;
    line-height: 1.6;
    color: ${({ theme }) => theme.colors.body};
    word-break: keep-all;
  }

  .back {
    margin-top: 20px;
    padding: 12px 20px;
    border: 1px solid ${({ theme }) => theme.colors.border};
    border-radius: 14px;
    background-color: ${({ theme }) => theme.colors.white};
    font-size: 16px;
    font-weight: 500;
    line-height: 1.2;
    color: ${({ theme }) => theme.colors.strong};
    text-decoration: none;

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
    gap: 12px;
    padding: 96px 24px 120px;

    .title {
      font-size: 26px;
    }

    .description {
      font-size: 15px;
    }

    .back {
      margin-top: 16px;
    }
  }
`
