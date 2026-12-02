import styled from 'styled-components'
import { ChevronLeftIcon, ChevronRightIcon } from 'src/components/icons'
import { respondMobile } from 'src/styles'

type Props = {
  /** 0부터 시작하는 현재 페이지 */
  current: number
  totalPages: number
  onChange: (page: number) => void
}

const GROUP_SIZE = 5

/** 토스 테크 방식 — 5개씩 묶어서 번호를 보여 주고, 화살표로 한 페이지씩 이동한다. */
const Pagination = ({ current, totalPages, onChange }: Props) => {
  const start = Math.floor(current / GROUP_SIZE) * GROUP_SIZE
  const pages = Array.from(
    { length: Math.min(GROUP_SIZE, totalPages - start) },
    (_, i) => start + i
  )

  return (
    <StyledNav aria-label="페이지">
      <button
        type="button"
        className="arrow"
        onClick={() => onChange(current - 1)}
        disabled={current === 0}
        aria-label="이전 페이지"
      >
        <ChevronLeftIcon />
      </button>
      {pages.map((page) => (
        <button
          key={page}
          type="button"
          className="page"
          onClick={() => onChange(page)}
          aria-current={page === current ? 'page' : undefined}
        >
          {page + 1}
        </button>
      ))}
      <button
        type="button"
        className="arrow"
        onClick={() => onChange(current + 1)}
        disabled={current >= totalPages - 1}
        aria-label="다음 페이지"
      >
        <ChevronRightIcon />
      </button>
    </StyledNav>
  )
}

export default Pagination

const StyledNav = styled.nav`
  display: flex;
  justify-content: center;
  gap: 8px;
  width: 300px;
  padding-top: 26px;

  button {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    padding: 0;
    border: none;
    border-radius: 10px;
    background: transparent;
    font: inherit;
    font-size: 16px;
    line-height: 1.2;
    cursor: pointer;

    &:hover:not(:disabled):not([aria-current='page']) {
      background-color: ${({ theme }) => theme.colors.panel};
    }

    &:focus-visible {
      outline: 2px solid ${({ theme }) => theme.colors.blue};
      outline-offset: 2px;
    }
  }

  .page {
    color: ${({ theme }) => theme.colors.body};

    &[aria-current='page'] {
      background-color: ${({ theme }) => theme.colors.chip};
      font-weight: 600;
      color: ${({ theme }) => theme.colors.ink};
    }
  }

  .arrow {
    color: ${({ theme }) => theme.colors.icon};

    svg {
      width: 24px;
      height: 24px;
    }

    &:disabled {
      opacity: 0.45;
      cursor: default;
    }
  }

  ${respondMobile} {
    gap: 4px;
    width: 290px;
    padding-top: 24px;

    button {
      width: 38px;
      height: 38px;
    }
  }
`
