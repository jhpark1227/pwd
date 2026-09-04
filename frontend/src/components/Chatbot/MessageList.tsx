import { useEffect, useRef } from 'react'
import styled from 'styled-components'
import { RobotIcon } from './icons'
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
    <StyledWrapper>
      <div className="log" role="log" aria-live="polite" aria-label="대화 내용">
        {messages.map((message) =>
          message.role === 'user' ? (
            <div key={message.id} className="row user">
              <span className="time">{message.time}</span>
              <div className="bubble userBubble">{message.text}</div>
            </div>
          ) : (
            <div key={message.id} className="row bot">
              <div className="botLine">
                <div className="botAvatar">
                  <RobotIcon className="botAvatarIcon" />
                </div>
                <div
                  className={`bubble botBubble${message.isError ? ' errorBubble' : ''}`}
                >
                  {message.text}
                </div>
              </div>
              <span className="time">{message.time}</span>
            </div>
          )
        )}

        {isTyping && (
          <div className="row bot">
            <div className="botLine">
              <div className="botAvatar">
                <RobotIcon className="botAvatarIcon" />
              </div>
              <div className="bubble botBubble typing" aria-label="답변을 작성하는 중">
                <span />
                <span />
                <span />
              </div>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>
    </StyledWrapper>
  )
}

export default MessageList

const StyledWrapper = styled.div`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;

  > .log {
    display: flex;
    flex-direction: column;
    gap: 18px;
    padding: 20px 16px;
  }

  .row {
    display: flex;
    flex-direction: column;
    gap: 6px;

    &.user {
      align-items: flex-end;
    }

    &.bot {
      align-items: flex-start;
    }
  }

  .time {
    font-size: 11px;
    color: ${({ theme }) => theme.chatbot.subText};
  }

  .row.user > .time {
    align-self: center;
  }

  .row.bot > .time {
    padding-left: 40px;
  }

  .botLine {
    display: flex;
    align-items: flex-start;
    gap: 8px;
  }

  .botAvatar {
    display: flex;
    flex: none;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background-color: ${({ theme }) => theme.chatbot.avatarBg};

    > .botAvatarIcon {
      width: 19px;
      height: 19px;
      color: ${({ theme }) => theme.chatbot.avatarIcon};
    }
  }

  .bubble {
    max-width: 218px;
    padding: 12px 14px;
    border-radius: 12px;
    font-size: 13.5px;
    line-height: 1.65;
    white-space: pre-wrap;
    word-break: break-word;
  }

  .userBubble {
    background-color: ${({ theme }) => theme.chatbot.userBubbleBg};
    color: ${({ theme }) => theme.chatbot.userBubbleText};
  }

  .botBubble {
    background-color: ${({ theme }) => theme.chatbot.botBubbleBg};
    color: ${({ theme }) => theme.chatbot.botBubbleText};
  }

  .errorBubble {
    color: ${({ theme }) => theme.colors.red11};
  }

  .typing {
    display: flex;
    align-items: center;
    gap: 5px;

    > span {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background-color: ${({ theme }) => theme.chatbot.subText};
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
