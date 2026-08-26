import React from 'react'
import styled, { keyframes } from 'styled-components'

type Props = {
  count: number
}

const formatCount = (count: number): string => {
  if (count < 1000) return String(count)
  if (count < 10000) return `${(count / 1000).toFixed(1).replace(/\.0$/, '')}K`
  return `${Math.round(count / 1000)}K`
}

const ViewCount: React.FC<Props> = ({ count }) => {
  return (
    <StyledWrapper title={`조회수 ${count.toLocaleString()}회`}>
      <svg
        className="icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
      <span className="count">{formatCount(count)}</span>
    </StyledWrapper>
  )
}

export default ViewCount

const pulse = keyframes`
  0% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.12); opacity: 0.75; }
  100% { transform: scale(1); opacity: 1; }
`

const StyledWrapper = styled.div`
  display: inline-flex;
  gap: 0.3rem;
  align-items: center;
  color: ${({ theme }) => theme.colors.gray10};
  font-variant-numeric: tabular-nums;
  white-space: nowrap;

  .icon {
    width: 0.95em;
    height: 0.95em;
    flex-shrink: 0;
    opacity: 0.75;
    transform-origin: center;
  }

  &:hover .icon {
    animation: ${pulse} 600ms ease-in-out;
    opacity: 1;
  }
`
