import styled from 'styled-components'
import React from 'react'
import { Emoji } from 'src/components/Emoji'

interface Props extends React.InputHTMLAttributes<HTMLInputElement> {}

const SearchInput: React.FC<Props> = ({ ...props }) => {
  return (
    <StyledWrapper>
      <div className="top">
        <Emoji>🔎</Emoji> Search
      </div>
      <input
        className="mid"
        type="text"
        placeholder="Search Keyword..."
        {...props}
      />
    </StyledWrapper>
  )
}

export default SearchInput

const StyledWrapper = styled.div`
  margin-bottom: 1rem;

  @media (min-width: 768px) {
    margin-bottom: 2rem;
  }

  > .top {
    padding: 0.25rem;
    margin-bottom: 0.75rem;
  }

  > .mid {
    padding: 0.5rem 1.25rem;
    border-radius: 1rem;
    border: none;
    outline: none;
    width: 100%;
    background-color: ${({ theme }) => theme.colors.gray4};
    color: ${({ theme }) => theme.colors.gray12};
    font-size: 0.875rem;

    &::placeholder {
      color: ${({ theme }) => theme.colors.gray9};
    }
  }
`
