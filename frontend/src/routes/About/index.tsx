import styled from 'styled-components'

const About: React.FC = () => {
  return (
    <StyledWrapper>
      <span className="icon">🚧</span>
      <h2>공사 중입니다</h2>
      <p>페이지를 준비하고 있어요. 조금만 기다려주세요.</p>
    </StyledWrapper>
  )
}

export default About

const StyledWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 60vh;
  gap: 1rem;
  text-align: center;

  .icon {
    font-size: 4rem;
  }

  h2 {
    margin: 0;
    font-size: 1.5rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.gray12};
  }

  p {
    margin: 0;
    color: ${({ theme }) => theme.colors.gray11};
    font-size: 0.95rem;
  }
`
