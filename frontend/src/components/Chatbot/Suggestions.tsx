import styled from 'styled-components'
import { ChevronRightIcon } from 'src/components/icons'

const SUGGESTIONS = ['최근 글 추천해줘', 'Dev 글만 모아서 보여줘', '태그로 글 찾는 방법이 궁금해']

type Props = {
  onSelect: (text: string) => void
}

/** 웰컴 상태 — 인사 + 고정 질문 추천 3개. */
const Suggestions = ({ onSelect }: Props) => {
  return (
    <StyledWrapper>
      <div className="greeting">
        <h2 className="title">무엇을 도와드릴까요?</h2>
        <p className="sub">글 추천부터 궁금한 점까지 편하게 물어보세요.</p>
      </div>
      <ul className="list">
        {SUGGESTIONS.map((text) => (
          <li key={text}>
            <button type="button" className="item" onClick={() => onSelect(text)}>
              {text}
              <ChevronRightIcon className="chevron" />
            </button>
          </li>
        ))}
      </ul>
    </StyledWrapper>
  )
}

export default Suggestions

const StyledWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;

  .greeting {
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 24px 0 16px;
  }

  .title {
    margin: 0;
    font-size: 26px;
    font-weight: 800;
    line-height: 1.35;
    color: ${({ theme }) => theme.colors.ink};
  }

  .sub {
    margin: 0;
    font-size: 15px;
    line-height: 1.5;
    color: ${({ theme }) => theme.colors.sub};
  }

  .list {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    padding: 16px 18px;
    border: none;
    border-radius: 16px;
    background-color: ${({ theme }) => theme.colors.chip};
    font: inherit;
    font-size: 15px;
    font-weight: 600;
    line-height: 1.2;
    color: ${({ theme }) => theme.colors.ink};
    text-align: left;
    cursor: pointer;

    .chevron {
      flex: none;
      width: 24px;
      height: 24px;
      color: ${({ theme }) => theme.colors.icon};
    }

    &:hover {
      background-color: ${({ theme }) => theme.colors.line};
    }

    &:focus-visible {
      outline: 2px solid ${({ theme }) => theme.colors.blue};
      outline-offset: 2px;
    }
  }
`
