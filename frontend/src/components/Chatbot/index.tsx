import { useCallback, useState } from 'react'
import styled from 'styled-components'
import { respondMobile, respondTablet } from 'src/styles'
import Launcher from './Launcher'
import Panel from './Panel'
import { useChat } from './useChat'

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false)
  const { messages, isTyping, sendMessage } = useChat()

  // 닫아도 대화(conversationId 포함)는 유지해서 다시 열면 이어서 대화한다.
  const handleClose = useCallback(() => setIsOpen(false), [])

  return (
    <StyledWrapper data-open={isOpen}>
      {isOpen ? (
        <Panel
          messages={messages}
          isTyping={isTyping}
          onSend={sendMessage}
          onClose={handleClose}
        />
      ) : (
        <Launcher onClick={() => setIsOpen(true)} />
      )}
    </StyledWrapper>
  )
}

export default Chatbot

const StyledWrapper = styled.div`
  position: fixed;
  right: 32px;
  bottom: 32px;
  z-index: ${({ theme }) => theme.zIndexes.chatbot};

  ${respondTablet} {
    &[data-open='false'] {
      right: 24px;
      bottom: 24px;
    }
  }

  ${respondMobile} {
    &[data-open='false'] {
      right: 16px;
      bottom: 16px;
    }
  }

  @media (max-width: 480px) {
    &[data-open='true'] {
      inset: 0;
    }
  }
`
