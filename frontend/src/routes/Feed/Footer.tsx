import React from 'react'
import styled from 'styled-components'

type Props = {
  className?: string
}

const Footer: React.FC<Props> = ({ className }) => {
  return <StyledWrapper className={className} />
}

export default Footer

const StyledWrapper = styled.div`
  a {
    display: inline-block;
    margin-top: 0.75rem;
    font-size: 0.875rem;
    line-height: 1.25rem;
    color: ${({ theme }) => theme.colors.gray10};
    cursor: pointer;

    &:hover {
      color: ${({ theme }) => theme.colors.gray12};
    }
  }
`
