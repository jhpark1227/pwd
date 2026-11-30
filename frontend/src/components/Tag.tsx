import styled from 'styled-components'
import { useNavigate } from 'react-router-dom'
import React from 'react'

type Props = {
  children: string
  id?: string
}

const Tag: React.FC<Props> = ({ children, id }) => {
  const navigate = useNavigate()

  const handleClick = () => {
    navigate(`/?tag=${id ?? children}`)
  }

  return (
    <StyledWrapper onClick={handleClick}>
      {children}
    </StyledWrapper>
  )
}

export default Tag

const StyledWrapper = styled.div`
  padding-top: 0.25rem;
  padding-bottom: 0.25rem;
  padding-left: 0.5rem;
  padding-right: 0.5rem;
  border-radius: 50px;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 400;
  color: ${({ theme }) => theme.colors.gray10};
  background-color: ${({ theme }) => theme.colors.gray5};
  cursor: pointer;
`
