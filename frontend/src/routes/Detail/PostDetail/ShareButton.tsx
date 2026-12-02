import styled from 'styled-components'
import Toast from 'src/components/Toast'
import useToast from 'src/hooks/useToast'
import { LinkIcon } from 'src/components/icons'

/** 현재 주소를 클립보드에 복사하고 토스트로 알린다. */
const ShareButton = () => {
  const toast = useToast()

  const handleClick = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      toast.show('링크가 복사됐어요')
    } catch {
      // 클립보드 권한이 없으면 조용히 무시한다.
    }
  }

  return (
    <>
      <StyledButton type="button" onClick={handleClick}>
        <LinkIcon className="icon" />
        공유하기
      </StyledButton>
      <Toast message={toast.message} />
    </>
  )
}

export default ShareButton

const StyledButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 12px 20px 12px 16px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 14px;
  background-color: ${({ theme }) => theme.colors.white};
  font: inherit;
  font-size: 17px;
  font-weight: 500;
  line-height: 1.2;
  color: ${({ theme }) => theme.colors.strong};
  cursor: pointer;

  .icon {
    width: 24px;
    height: 24px;
    color: ${({ theme }) => theme.colors.icon};
  }

  &:hover {
    background-color: ${({ theme }) => theme.colors.panel};
    border-color: ${({ theme }) => theme.colors.icon};
  }

  &:active {
    background-color: ${({ theme }) => theme.colors.chip};
  }

  &:disabled {
    opacity: 0.4;
    cursor: default;
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.blue};
    outline-offset: 2px;
  }
`
