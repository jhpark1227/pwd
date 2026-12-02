import { useEffect, useState } from 'react'
import styled from 'styled-components'
import { SparkIcon } from 'src/components/icons'

const HINT_SEEN_KEY = 'pwd-chat-hint-seen'
const HINT_DURATION_MS = 5000

type Props = {
  onClick: () => void
}

/** 오른쪽 아래 고정 진입 버튼. 처음 방문했을 때만 안내 말풍선을 잠깐 보여 준다. */
const Launcher = ({ onClick }: Props) => {
  const [showHint, setShowHint] = useState(() => {
    try {
      return localStorage.getItem(HINT_SEEN_KEY) === null
    } catch {
      return false
    }
  })

  useEffect(() => {
    if (!showHint) return
    try {
      localStorage.setItem(HINT_SEEN_KEY, '1')
    } catch {
      // 저장이 막혀 있어도 말풍선은 이번 한 번만 보인다.
    }
    const timer = window.setTimeout(() => setShowHint(false), HINT_DURATION_MS)
    return () => window.clearTimeout(timer)
  }, [showHint])

  const handleClick = () => {
    setShowHint(false)
    onClick()
  }

  return (
    <StyledWrapper>
      {showHint && (
        <div className="hint" role="presentation">
          궁금한 게 있으면 물어보세요
        </div>
      )}
      <button type="button" className="button" onClick={handleClick} aria-label="챗봇 열기">
        <SparkIcon className="icon" />
      </button>
    </StyledWrapper>
  )
}

export default Launcher

const StyledWrapper = styled.div`
  position: relative;

  .hint {
    position: absolute;
    right: 0;
    bottom: calc(100% + 12px);
    padding: 12px 16px;
    border: 1px solid ${({ theme }) => theme.colors.line};
    border-radius: 16px;
    background-color: ${({ theme }) => theme.colors.white};
    box-shadow: 0 6px 24px rgba(0, 0, 0, 0.12);
    font-size: 14px;
    font-weight: 600;
    line-height: 1.2;
    color: ${({ theme }) => theme.colors.ink};
    white-space: nowrap;
    pointer-events: none;
  }

  .button {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 56px;
    height: 56px;
    padding: 0;
    border: 1px solid ${({ theme }) => theme.colors.line};
    border-radius: 50%;
    background-color: ${({ theme }) => theme.colors.white};
    box-shadow: ${({ theme }) => theme.shadows.float};
    color: ${({ theme }) => theme.colors.blue};
    cursor: pointer;
    transition: box-shadow 0.15s ease, border-color 0.15s ease, background-color 0.15s ease;

    .icon {
      width: 26px;
      height: 26px;
    }

    &:hover {
      border-color: ${({ theme }) => theme.colors.border};
      box-shadow: 0 10px 28px rgba(0, 0, 0, 0.2);
    }

    &:active {
      background-color: ${({ theme }) => theme.colors.panel};
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
    }

    &:focus-visible {
      outline: 2px solid ${({ theme }) => theme.colors.blue};
      outline-offset: 3px;
    }
  }
`
