import styled from 'styled-components'
import { RobotIcon } from './icons'

const Welcome = () => {
  return (
    <StyledWrapper>
      <div className="avatar">
        <RobotIcon className="avatarIcon" />
      </div>
      <h2 className="title">안녕하세요! 👋</h2>
      <p className="description">
        무엇을 도와드릴까요?
        <br />
        궁금한 점을 말씀해 주세요.
      </p>
    </StyledWrapper>
  )
}

export default Welcome

const StyledWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40px 24px 24px;

  > .avatar {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 76px;
    height: 76px;
    border-radius: 50%;
    background-color: ${({ theme }) => theme.chatbot.avatarBg};

    > .avatarIcon {
      width: 40px;
      height: 40px;
      color: ${({ theme }) => theme.chatbot.avatarIcon};
    }
  }

  > .title {
    margin: 24px 0 0;
    font-size: 18px;
    font-weight: 700;
    color: ${({ theme }) => theme.chatbot.text};
  }

  > .description {
    margin: 10px 0 0;
    font-size: 14px;
    line-height: 1.6;
    text-align: center;
    color: ${({ theme }) => theme.chatbot.subText};
  }
`
