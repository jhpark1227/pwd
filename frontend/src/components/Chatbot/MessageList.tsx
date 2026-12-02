import { useEffect, useRef } from 'react'
import styled from 'styled-components'
import type { ChatMessage } from './types'

type Props = {
  messages: ChatMessage[]
  isTyping: boolean
}

const MessageList = ({ messages, isTyping }: Props) => {
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: 'end' })
  }, [messages, isTyping])

  return (
    <StyledLog role="log" aria-live="polite" aria-label="대화 내용">
      {messages.map((message) => (
        <div
          key={message.id}
          className={`bubble ${message.role}${message.isError ? ' error' : ''}`}
        >
          {message.text}
        </div>
      ))}
      {isTyping && (
        <div className="bubble bot typing" aria-label="답변을 기다리는 중이에요">
          <span />
          <span />
          <span />
        </div>
      )}
      <div ref={bottomRef} />
    </StyledLog>
  )
}

export default MessageList

const StyledLog = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 8px 0;

  .bubble {
    max-width: 260px;
    padding: 12px 16px;
    border-radius: 18px;
    font-size: 15px;
    line-height: 1.5;
    white-space: pre-wrap;
    word-break: break-word;
  }

  .bot {
    align-self: flex-start;
    background-color: ${({ theme }) => theme.colors.chip};
    color: ${({ theme }) => theme.colors.ink};
  }

  .user {
    align-self: flex-end;
    background-color: ${({ theme }) => theme.colors.blue};
    color: ${({ theme }) => theme.colors.white};
  }

  .error {
    color: ${({ theme }) => theme.colors.danger};
  }

  .typing {
    display: flex;
    align-items: center;
    gap: 5px;
    height: 46px;

    > span {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background-color: ${({ theme }) => theme.colors.sub};
      animation: chatbot-typing 1.2s infinite ease-in-out;

      &:nth-child(2) {
        animation-delay: 0.15s;
      }

      &:nth-child(3) {
        animation-delay: 0.3s;
      }
    }
  }

  @keyframes chatbot-typing {
    0%,
    60%,
    100% {
      opacity: 0.3;
      transform: translateY(0);
    }
    30% {
      opacity: 1;
      transform: translateY(-3px);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .typing > span {
      animation: none;
      opacity: 0.6;
    }
  }
`
