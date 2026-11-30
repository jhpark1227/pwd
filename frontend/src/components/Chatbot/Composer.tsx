import { useState } from 'react'
import type { FormEvent } from 'react'
import styled, { css } from 'styled-components'
import { SendIcon } from './icons'

type Props = {
  onSend: (text: string) => void
  /**
   * welcome — 전송 버튼이 입력창 바깥의 별도 박스 (시안 3번)
   * chat — 전송 버튼이 입력창 안쪽에 인라인 (시안 4번)
   */
  variant: 'welcome' | 'chat'
  /** 답변을 기다리는 동안 입력과 전송을 막는다. */
  disabled?: boolean
}

const Composer = ({ onSend, variant, disabled = false }: Props) => {
  const [value, setValue] = useState('')

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (disabled || !value.trim()) return
    onSend(value)
    setValue('')
  }

  return (
    <StyledForm onSubmit={handleSubmit} $variant={variant}>
      <div className="field">
        <input
          className="input"
          type="text"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="메시지를 입력하세요..."
          aria-label="메시지 입력"
          disabled={disabled}
        />
        {variant === 'chat' && (
          <button
            type="submit"
            className="iconButton"
            aria-label="전송"
            disabled={disabled}
          >
            <SendIcon className="icon" />
          </button>
        )}
      </div>
      {variant === 'welcome' && (
        <button
          type="submit"
          className="sendBox"
          aria-label="전송"
          disabled={disabled}
        >
          <SendIcon className="icon" />
        </button>
      )}
    </StyledForm>
  )
}

export default Composer

const StyledForm = styled.form<{ $variant: 'welcome' | 'chat' }>`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 14px;
  border-top: 1px solid ${({ theme }) => theme.chatbot.border};
  background-color: ${({ theme }) => theme.chatbot.background};

  > .field {
    display: flex;
    align-items: center;
    flex: 1;
    min-width: 0;
    gap: 4px;
    padding: 0 10px;
    height: 40px;
    border: 1px solid ${({ theme }) => theme.chatbot.border};
    border-radius: 8px;
    background-color: ${({ theme }) => theme.chatbot.background};
    transition: border-color 0.15s ease;

    &:focus-within {
      border-color: ${({ theme }) => theme.chatbot.primary};
    }

    > .input {
      flex: 1;
      min-width: 0;
      border: none;
      outline: none;
      background: transparent;
      font-family: inherit;
      font-size: 13.5px;
      color: ${({ theme }) => theme.chatbot.text};

      &::placeholder {
        color: ${({ theme }) => theme.chatbot.subText};
      }

      &:disabled {
        cursor: default;
      }
    }
  }

  .iconButton {
    display: flex;
    flex: none;
    align-items: center;
    justify-content: center;
    width: 28px;
    height: 28px;
    padding: 0;
    border: none;
    border-radius: 6px;
    background: transparent;
    color: ${({ theme }) => theme.chatbot.subText};
    cursor: pointer;

    > .icon {
      width: 18px;
      height: 18px;
    }

    &:hover {
      color: ${({ theme }) => theme.chatbot.primary};
    }

    &:focus-visible {
      outline: 2px solid ${({ theme }) => theme.chatbot.primary};
      outline-offset: 1px;
    }

    &:disabled {
      cursor: default;
      opacity: 0.45;

      &:hover {
        color: ${({ theme }) => theme.chatbot.subText};
      }
    }
  }

  ${({ $variant }) =>
    $variant === 'welcome' &&
    css`
      > .sendBox {
        display: flex;
        flex: none;
        align-items: center;
        justify-content: center;
        width: 44px;
        height: 40px;
        border: 1px solid ${({ theme }) => theme.chatbot.border};
        border-radius: 8px;
        background-color: ${({ theme }) => theme.chatbot.background};
        color: ${({ theme }) => theme.chatbot.subText};
        cursor: pointer;
        transition: color 0.15s ease, border-color 0.15s ease;

        > .icon {
          width: 19px;
          height: 19px;
        }

        &:hover {
          color: ${({ theme }) => theme.chatbot.primary};
          border-color: ${({ theme }) => theme.chatbot.primary};
        }

        &:focus-visible {
          outline: 2px solid ${({ theme }) => theme.chatbot.primary};
          outline-offset: 1px;
        }

        &:disabled {
          cursor: default;
          opacity: 0.45;

          &:hover {
            color: ${({ theme }) => theme.chatbot.subText};
            border-color: ${({ theme }) => theme.chatbot.border};
          }
        }
      }
    `}
`
