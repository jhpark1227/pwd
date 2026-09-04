import { useEffect } from 'react'
import styled from 'styled-components'
import Composer from './Composer'
import MessageList from './MessageList'
import Welcome from './Welcome'
import { ChevronDownIcon, CloseIcon } from './icons'
import type { ChatMessage } from './types'

type Props = {
  messages: ChatMessage[]
  isTyping: boolean
  onSend: (text: string) => void
  onCollapse: () => void
  onClose: () => void
}

const Panel = ({
  messages,
  isTyping,
  onSend,
  onCollapse,
  onClose,
}: Props) => {
  const hasMessages = messages.length > 0

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  return (
    <StyledPanel role="dialog" aria-modal="false" aria-label="AI 챗봇">
      <header className="header">
        <div className="identity">
          <strong className="title">AI 챗봇</strong>
          <span className="status">
            <span className="dot" />
            온라인
          </span>
        </div>
        <div className="actions">
          <button
            type="button"
            className="action"
            onClick={onCollapse}
            aria-label="챗봇 접기"
          >
            <ChevronDownIcon className="icon" />
          </button>
          <button
            type="button"
            className="action"
            onClick={onClose}
            aria-label="챗봇 닫기"
          >
            <CloseIcon className="icon" />
          </button>
        </div>
      </header>

      {hasMessages ? (
        <MessageList messages={messages} isTyping={isTyping} />
      ) : (
        <div className="welcomeArea">
          <Welcome />
        </div>
      )}

      <Composer
        onSend={onSend}
        variant={hasMessages ? 'chat' : 'welcome'}
        disabled={isTyping}
      />
    </StyledPanel>
  )
}

export default Panel

const StyledPanel = styled.div`
  display: flex;
  flex-direction: column;
  width: 336px;
  height: 600px;
  max-height: calc(100vh - 140px);
  border-radius: 16px;
  overflow: hidden;
  background-color: ${({ theme }) => theme.chatbot.background};
  box-shadow: ${({ theme }) => theme.chatbot.panelShadow};

  > .header {
    display: flex;
    flex: none;
    align-items: flex-start;
    justify-content: space-between;
    padding: 16px 16px 18px;
    background-color: ${({ theme }) => theme.chatbot.headerBg};
    color: ${({ theme }) => theme.chatbot.onPrimary};

    > .identity {
      display: flex;
      flex-direction: column;
      gap: 5px;

      > .title {
        font-size: 15px;
        font-weight: 700;
        line-height: 1.2;
      }

      > .status {
        display: flex;
        align-items: center;
        gap: 5px;
        font-size: 11.5px;
        opacity: 0.92;

        > .dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background-color: ${({ theme }) => theme.chatbot.online};
        }
      }
    }

    > .actions {
      display: flex;
      align-items: center;
      gap: 4px;

      > .action {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 30px;
        height: 30px;
        padding: 0;
        border: none;
        border-radius: 6px;
        background: transparent;
        color: inherit;
        cursor: pointer;
        transition: background-color 0.15s ease;

        > .icon {
          width: 21px;
          height: 21px;
        }

        &:hover {
          background-color: rgba(255, 255, 255, 0.16);
        }

        &:focus-visible {
          outline: 2px solid ${({ theme }) => theme.chatbot.onPrimary};
          outline-offset: -2px;
        }
      }
    }
  }

  > .welcomeArea {
    display: flex;
    flex: 1;
    align-items: center;
    justify-content: center;
    min-height: 0;
    overflow-y: auto;
  }

  @media (max-width: 480px) {
    width: 100vw;
    height: 100vh;
    height: 100dvh;
    max-height: none;
    border-radius: 0;
  }
`
