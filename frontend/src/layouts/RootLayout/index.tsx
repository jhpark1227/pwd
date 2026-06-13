import React from 'react'
import Header from './Header'
import styled from 'styled-components'

type Props = {
  children: React.ReactNode
}

const RootLayout = ({ children }: Props) => {
  return (
    <StyledApp>
      <Header fullWidth={false} />
      <StyledMain>{children}</StyledMain>
    </StyledApp>
  )
}

export default RootLayout

const StyledApp = styled.div`
  min-height: 100vh;
  color: ${({ theme }) => theme.colors.gray12};
  background-color: ${({ theme }) => theme.colors.gray2};
  font-family: 'Pretendard', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
  color-scheme: ${({ theme }) => theme.scheme};
`

const StyledMain = styled.main`
  margin: 0 auto;
  width: 100%;
  max-width: 1120px;
  padding: 0 1rem;
`
