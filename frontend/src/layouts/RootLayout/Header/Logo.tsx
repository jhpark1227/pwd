import { Link } from 'react-router-dom'
import { CONFIG } from 'src/config'
import styled from 'styled-components'

const Logo = () => {
  return (
    <StyledWrapper to="/" aria-label={CONFIG.blog.title}>
      {CONFIG.blog.title}
    </StyledWrapper>
  )
}

export default Logo

const StyledWrapper = styled(Link)`
  all: unset;
  cursor: pointer;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.gray12};
`
