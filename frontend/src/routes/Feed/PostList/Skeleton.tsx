import styled from 'styled-components'
import { respondMobile } from 'src/styles'

const ROWS = 5

/** 글 행 모양의 로딩 스켈레톤. 짝수 줄에는 썸네일 자리를 둔다. */
const Skeleton = () => {
  return (
    <StyledList aria-busy="true" aria-label="글 목록을 불러오는 중">
      {Array.from({ length: ROWS }, (_, i) => (
        <div key={i} className="row">
          <div className="text">
            <span className="bar chip" />
            <span className="bar title" />
            <span className="bar line" />
            <span className="bar line short" />
            <span className="bar date" />
          </div>
          {i % 2 === 0 && <span className="bar thumb" />}
        </div>
      ))}
    </StyledList>
  )
}

export default Skeleton

const StyledList = styled.div`
  .row {
    display: flex;
    align-items: center;
    gap: 28px;
    padding: 28px 0;
  }

  .text {
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 12px;
  }

  .bar {
    display: block;
    border-radius: 6px;
    background-color: ${({ theme }) => theme.colors.chip};
  }

  .chip {
    width: 60px;
    height: 22px;
    border-radius: 8px;
  }

  .title {
    width: 70%;
    height: 22px;
  }

  .line {
    width: 100%;
    height: 16px;

    &.short {
      width: 60%;
    }
  }

  .date {
    width: 80px;
    height: 14px;
  }

  .thumb {
    flex: none;
    width: 200px;
    height: 130px;
    border-radius: 16px;
  }

  ${respondMobile} {
    .row {
      gap: 16px;
      padding: 20px 0;
    }

    .text {
      gap: 10px;
    }

    .title {
      height: 20px;
    }

    .line {
      display: none;
    }

    .thumb {
      width: 88px;
      height: 88px;
      border-radius: 14px;
    }
  }
`
