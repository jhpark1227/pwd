import { useState } from 'react'
import type { FormEvent } from 'react'
import styled from 'styled-components'
import { ArrowUpIcon } from 'src/components/icons'

type Props = {
  onSend: (text: string) => void
  /** 답변을 기다리는 동안 입력과 전송을 막는다. */
  disabled?: boolean
}

const Composer = ({ onSend, disabled = false }: Props) => {
  const [value, setValue] = useState('')
  const canSend = !disabled && value.trim().length > 0

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (!canSend) return
    onSend(value)
    setValue('')
  }

  return (
    <StyledForm onSubmit={handleSubmit}>
      <div className="field" data-disabled={disabled}>
        <input
          className="input"
          type="text"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="무엇이든 물어보세요"
          aria-label="메시지 입력"
          disabled={disabled}
        />
        <button type="submit" className="send" aria-label="전송" disabled={!canSend}>
          <ArrowUpIcon className="icon" />
        </button>
      </div>
    </StyledForm>
  )
}

export default Composer

const StyledForm = styled.form`
  flex: none;
  padding: 12px 16px 20px;

  .field {
    display: flex;
    align-items: center;
    gap: 8px;
    height: 48px;
    padding: 0 6px 0 18px;
    border: 2px solid transparent;
    border-radius: 24px;
    background-color: ${({ theme }) => theme.colors.chip};
    transition: background-color 0.15s ease, border-color 0.15s ease;

    &:focus-within {
      border-color: ${({ theme }) => theme.colors.blue};
      background-color: ${({ theme }) => theme.colors.white};
    }

    &[data-disabled='true'] {
      opacity: 0.6;
    }
  }

  .input {
    flex: 1;
    min-width: 0;
    padding: 0;
    border: none;
    outline: none;
    background: transparent;
    font: inherit;
    font-size: 15px;
    color: ${({ theme }) => theme.colors.ink};

    &::placeholder {
      color: ${({ theme }) => theme.colors.sub};
    }

    &:disabled {
      cursor: default;
    }
  }

  .send {
    display: flex;
    flex: none;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    padding: 0;
    border: none;
    border-radius: 50%;
    background-color: ${({ theme }) => theme.colors.blue};
    color: ${({ theme }) => theme.colors.white};
    cursor: pointer;

    .icon {
      width: 24px;
      height: 24px;
    }

    &:disabled {
      opacity: 0.4;
      cursor: default;
    }

    &:focus-visible {
      outline: 2px solid ${({ theme }) => theme.colors.blue};
      outline-offset: 2px;
    }
  }
`
