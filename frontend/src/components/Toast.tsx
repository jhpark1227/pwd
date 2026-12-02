import { createPortal } from 'react-dom'
import styled, { keyframes } from 'styled-components'
import { respondMobile } from 'src/styles'

type Props = {
  message: string | null
}

const Toast = ({ message }: Props) => {
  return createPortal(
    <StyledRegion role="status" aria-live="polite">
      {message && (
        <div className="toast">
          <span className="check" aria-hidden="true">
            ✓
          </span>
          <span className="message">{message}</span>
        </div>
      )}
    </StyledRegion>,
    document.body
  )
}

export default Toast

const enter = keyframes`
  from { opacity: 0; transform: translateY(-8px); }
  to { opacity: 1; transform: translateY(0); }
`

const StyledRegion = styled.div`
  position: fixed;
  top: 24px;
  left: 50%;
  z-index: ${({ theme }) => theme.zIndexes.dialog};
  transform: translateX(-50%);
  pointer-events: none;

  .toast {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 18px 34px;
    border-radius: 20px;
    background-color: ${({ theme }) => theme.colors.white};
    box-shadow: ${({ theme }) => theme.shadows.toast};
    white-space: nowrap;
    animation: ${enter} 0.2s ease;
  }

  .check {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 30px;
    height: 30px;
    border-radius: 50%;
    background-color: ${({ theme }) => theme.colors.success};
    font-size: 18px;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.white};
  }

  .message {
    font-size: 18px;
    font-weight: 500;
    line-height: 1.2;
    color: ${({ theme }) => theme.colors.strong};
  }

  ${respondMobile} {
    .toast {
      padding: 14px 24px;
    }

    .message {
      font-size: 16px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .toast {
      animation: none;
    }
  }
`
