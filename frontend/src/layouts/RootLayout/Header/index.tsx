import { Link, NavLink } from 'react-router-dom'
import styled from 'styled-components'
import Container from 'src/components/Container'
import Logo from 'src/components/Logo'
import { SearchIcon } from 'src/components/icons'
import { respondMobile } from 'src/styles'

const NAV_ITEMS = [
  { name: 'Blog', to: '/' },
  { name: 'News', to: '/news' },
]

const Header = () => {
  return (
    <StyledHeader>
      <Container className="inner">
        <Link to="/" className="logo" aria-label="홈으로">
          <Logo size={24} className="logoDesktop" />
          <Logo size={22} className="logoMobile" />
        </Link>
        <nav className="nav">
          <ul className="menu">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} end className="navItem">
                  {item.name}
                </NavLink>
              </li>
            ))}
          </ul>
          {/* 검색 화면은 이번 범위에 없어 아이콘만 둔다. */}
          <span className="search" aria-hidden="true">
            <SearchIcon />
          </span>
        </nav>
      </Container>
    </StyledHeader>
  )
}

export default Header

const StyledHeader = styled.header`
  position: sticky;
  top: 0;
  z-index: ${({ theme }) => theme.zIndexes.header};
  background-color: ${({ theme }) => theme.colors.white};

  .inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: ${({ theme }) => theme.variables.headerHeight}px;
  }

  .logo {
    display: flex;
    border-radius: 6px;

    &:focus-visible {
      outline: 2px solid ${({ theme }) => theme.colors.blue};
      outline-offset: 4px;
    }

    .logoMobile {
      display: none;
    }
  }

  .nav {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .menu {
    display: flex;
    gap: 8px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .navItem {
    display: block;
    padding: 8px 14px;
    border-radius: 10px;
    font-size: 15px;
    font-weight: 500;
    line-height: 1.2;
    color: ${({ theme }) => theme.colors.body};
    text-decoration: none;

    &:hover {
      background-color: ${({ theme }) => theme.colors.chip};
      color: ${({ theme }) => theme.colors.ink};
    }

    &.active {
      color: ${({ theme }) => theme.colors.ink};
      font-weight: 700;
    }

    &:focus-visible {
      outline: 2px solid ${({ theme }) => theme.colors.blue};
      outline-offset: 2px;
    }
  }

  .search {
    display: flex;
    color: ${({ theme }) => theme.colors.ink};

    svg {
      width: 24px;
      height: 24px;
    }
  }

  ${respondMobile} {
    .inner {
      height: ${({ theme }) => theme.variables.headerHeightMobile}px;
    }

    .logo {
      .logoDesktop {
        display: none;
      }
      .logoMobile {
        display: block;
      }
    }

    .menu {
      display: none;
    }
  }
`
