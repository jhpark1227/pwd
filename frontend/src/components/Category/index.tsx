import { useNavigate } from 'react-router-dom'
import React from 'react'
import { getColorClassByName } from './getColorClassByName'
import styled from 'styled-components'
import { colors } from 'src/styles'

type Props = {
  children: string
  id?: string
  readOnly?: boolean
}

const Category: React.FC<Props> = ({ readOnly = false, children, id }) => {
  const navigate = useNavigate()

  const handleClick = () => {
    if (readOnly) return
    navigate(`/?category=${id ?? children}`)
  }

  return (
    <StyledWrapper
      onClick={handleClick}
      style={{
        backgroundColor: getColorClassByName(children),
        cursor: readOnly ? 'default' : 'pointer',
      }}
    >
      {children}
    </StyledWrapper>
  )
}

export default Category

const StyledWrapper = styled.div`
  padding-top: 0.25rem;
  padding-bottom: 0.25rem;
  padding-left: 0.5rem;
  padding-right: 0.5rem;
  border-radius: 9999px;
  width: fit-content;
  font-size: 0.875rem;
  line-height: 1.25rem;
  opacity: 0.9;
  color: ${colors.dark.gray1};
`
