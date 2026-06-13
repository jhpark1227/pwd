import styled from 'styled-components'
import React from 'react'
import useScheme from 'src/hooks/useScheme'

const ThemeToggle: React.FC = () => {
  const [scheme, setScheme] = useScheme()

  const handleClick = () => {
    setScheme(scheme === 'light' ? 'dark' : 'light')
  }

  return (
    <StyledWrapper onClick={handleClick}>
      {scheme === 'light' ? '☀️' : '🌙'}
    </StyledWrapper>
  )
}

export default ThemeToggle

const StyledWrapper = styled.div`
  cursor: pointer;
  font-size: 1.1rem;
  line-height: 1;
`
