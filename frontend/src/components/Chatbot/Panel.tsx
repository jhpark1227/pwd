import { useEffect } from 'react'
import styled from 'styled-components'
import { CloseIcon, SparkIcon } from 'src/components/icons'
import Composer from './Composer'
import MessageList from './MessageList'
import Suggestions from './Suggestions'
import type { ChatMessage } from './types'

type Props = {
  messages: ChatMessage[]
  isTyping: boolean
  onSend: (text: string) => void
  /** 패널만 닫는다. 대화 내용은 유지된다. */
  onClose: () => void
}

const Panel = ({ messages, isTyping, onSend, onClose }: Props) => {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  return (
    <StyledPanel role="dialog" aria-modal="false" aria-label="pwd 도우미">
      <header className="header">
        <div className="identity">
          <span className="avatar" aria-hidden="true">
            <SparkIcon className="avatarIcon" />
          </span>
          <div className="texts">
            <strong className="name">pwd 도우미</strong>
            <span className="sub">무엇이든 물어보세요</span>
          </div>
        </div>
        <button type="button" className="close" onClick={onClose} aria-label="챗봇 닫기">
          <CloseIcon className="closeIcon" />
        </button>
      </header>

      <div className="body">
        {messages.length > 0 ? (
          <MessageList messages={messages} isTyping={isTyping} />
        ) : (
          <Suggestions onSelect={onSend} />
        )}
      </div>

      <Composer onSend={onSend} disabled={isTyping} />
    </StyledPanel>
  )
}

export default Panel

const StyledPanel = styled.div`
  display: flex;
  flex-direction: column;
  width: 380px;
  height: 640px;
  max-height: calc(100vh - 64px);
  max-height: calc(100dvh - 64px);
  border-radius: 24px;
  overflow: hidden;
  background-color: ${({ theme }) => theme.colors.white};
  box-shadow: ${({ theme }) => theme.shadows.popover};

  .header {
    display: flex;
    flex: none;
    align-items: center;
    justify-content: space-between;
    padding: 20px 16px 16px 24px;
  }

  .identity {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .avatar {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background-color: ${({ theme }) => theme.colors.blueBg};
    color: ${({ theme }) => theme.colors.blue};

    .avatarIcon {
      width: 24px;
      height: 24px;
    }
  }

  .texts {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .name {
    font-size: 17px;
    font-weight: 700;
    line-height: 1.2;
    color: ${({ theme }) => theme.colors.ink};
  }

  .sub {
    font-size: 13px;
    line-height: 1.2;
    color: ${({ theme }) => theme.colors.sub};
  }

  .close {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    padding: 0;
    border: none;
    border-radius: 50%;
    background: transparent;
    color: ${({ theme }) => theme.colors.faint};
    cursor: pointer;

    .closeIcon {
      width: 24px;
      height: 24px;
    }

    &:hover {
      background-color: ${({ theme }) => theme.colors.chip};
      color: ${({ theme }) => theme.colors.body};
    }

    &:focus-visible {
      outline: 2px solid ${({ theme }) => theme.colors.blue};
      outline-offset: 2px;
    }
  }

  .body {
    flex: 1;
    min-height: 0;
    padding: 8px 20px;
    overflow-y: auto;
    overscroll-behavior: contain;
  }

  /* 모바일은 시안이 없어 전체 화면으로 연다. */
  @media (max-width: 480px) {
    width: 100vw;
    height: 100vh;
    height: 100dvh;
    max-height: none;
    border-radius: 0;
  }
`
