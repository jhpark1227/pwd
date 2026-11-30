import styled from 'styled-components'
import { Link } from 'react-router-dom'

const NavBar: React.FC = () => {
  const links = [{ id: 1, name: 'About', to: '/about' }]
  return (
    <StyledWrapper>
      <ul>
        {links.map((link) => (
          <li key={link.id}>
            <Link to={link.to}>{link.name}</Link>
          </li>
        ))}
      </ul>
    </StyledWrapper>
  )
}

export default NavBar

const StyledWrapper = styled.div`
  flex-shrink: 0;
  ul {
    display: flex;
    flex-direction: row;
    list-style: none;
    margin: 0;
    padding: 0;
    li {
      display: block;
      margin-left: 1rem;
      a {
        all: unset;
        cursor: pointer;
        color: ${({ theme }) => theme.colors.gray11};
        &:hover {
          color: ${({ theme }) => theme.colors.gray12};
        }
      }
    }
  }
`
