import styled from 'styled-components'
import { useNavigate } from 'react-router-dom'
import React from 'react'

const Footer: React.FC = () => {
  const navigate = useNavigate()

  return (
    <StyledWrapper>
      <a onClick={() => navigate('/')}>← Back</a>
      <a onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        ↑ Top
      </a>
    </StyledWrapper>
  )
}

export default Footer

const StyledWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.gray10};

  a {
    margin-top: 0.5rem;
    cursor: pointer;

    &:hover {
      color: ${({ theme }) => theme.colors.gray12};
    }
  }
`
