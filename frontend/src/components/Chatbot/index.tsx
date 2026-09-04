import { useCallback, useState } from 'react'
import styled from 'styled-components'
import Launcher from './Launcher'
import Panel from './Panel'
import { useChat } from './useChat'

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false)
  const { messages, isTyping, sendMessage, reset } = useChat()

  /** 접기 — 대화 내용을 유지한 채 패널만 닫는다. */
  const handleCollapse = useCallback(() => setIsOpen(false), [])

  /** 닫기 — 대화를 초기화하고 닫는다. */
  const handleClose = useCallback(() => {
    setIsOpen(false)
    reset()
  }, [reset])

  return (
    <StyledWrapper $isOpen={isOpen}>
      {isOpen && (
        <Panel
          messages={messages}
          isTyping={isTyping}
          onSend={sendMessage}
          onCollapse={handleCollapse}
          onClose={handleClose}
        />
      )}
      <div className="launcher">
        <Launcher isOpen={isOpen} onClick={() => setIsOpen((prev) => !prev)} />
      </div>
    </StyledWrapper>
  )
}

export default Chatbot

const StyledWrapper = styled.div<{ $isOpen: boolean }>`
  position: fixed;
  right: 24px;
  bottom: 24px;
  z-index: ${({ theme }) => theme.zIndexes.chatbot};
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 14px;

  @media (max-width: 480px) {
    ${({ $isOpen }) =>
      $isOpen
        ? `
          inset: 0;
          right: 0;
          bottom: 0;
          gap: 0;
        `
        : ''}

    > .launcher {
      display: ${({ $isOpen }) => ($isOpen ? 'none' : 'block')};
    }
  }
`
