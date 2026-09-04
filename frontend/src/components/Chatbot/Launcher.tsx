import styled from 'styled-components'
import { ChatDotsIcon } from './icons'

type Props = {
  onClick: () => void
  isOpen: boolean
}

const Launcher = ({ onClick, isOpen }: Props) => {
  return (
    <StyledWrapper>
      <div className="tooltip" role="presentation">
        도움이 필요하신가요?
        <br />
        챗봇에게 물어보세요!
      </div>
      <button
        type="button"
        className="button"
        onClick={onClick}
        aria-label={isOpen ? '챗봇 닫기' : '챗봇 열기'}
        aria-expanded={isOpen}
      >
        <ChatDotsIcon className="icon" />
      </button>
    </StyledWrapper>
  )
}

export default Launcher

const StyledWrapper = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-end;

  > .tooltip {
    position: absolute;
    bottom: calc(100% + 14px);
    right: 4px;
    padding: 10px 14px;
    border-radius: 10px;
    background-color: ${({ theme }) => theme.chatbot.tooltipBg};
    color: ${({ theme }) => theme.chatbot.tooltipText};
    box-shadow: ${({ theme }) => theme.chatbot.tooltipShadow};
    font-size: 13px;
    line-height: 1.45;
    white-space: nowrap;
    pointer-events: none;
    opacity: 0;
    transform: translateY(6px);
    transition: opacity 0.18s ease, transform 0.18s ease;

    &::after {
      content: '';
      position: absolute;
      top: 100%;
      right: 22px;
      border: 7px solid transparent;
      border-top-color: ${({ theme }) => theme.chatbot.tooltipBg};
      border-bottom: 0;
    }
  }

  > .button {
    --chat-dot: ${({ theme }) => theme.chatbot.primary};

    display: flex;
    align-items: center;
    justify-content: center;
    width: 56px;
    height: 56px;
    border: none;
    border-radius: 50%;
    background-color: ${({ theme }) => theme.chatbot.primary};
    color: ${({ theme }) => theme.chatbot.onPrimary};
    box-shadow: ${({ theme }) => theme.chatbot.launcherShadow};
    cursor: pointer;
    transition: background-color 0.18s ease, transform 0.18s ease;

    > .icon {
      width: 28px;
      height: 28px;
    }

    &:hover {
      background-color: ${({ theme }) => theme.chatbot.primaryHover};
      transform: translateY(-2px);
    }

    &:focus-visible {
      outline: 2px solid ${({ theme }) => theme.chatbot.primary};
      outline-offset: 3px;
    }
  }

  &:hover > .tooltip,
  &:focus-within > .tooltip {
    opacity: 1;
    transform: translateY(0);
  }

  @media (hover: none) {
    > .tooltip {
      display: none;
    }
  }
`
