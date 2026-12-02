import styled from 'styled-components'
import Container from 'src/components/Container'
import Logo from 'src/components/Logo'
import { CONFIG } from 'src/config'
import { respondMobile } from 'src/styles'

const { profile } = CONFIG

// 값이 비어 있는 항목은 보여 주지 않는다.
const LINKS = [
  { name: 'GitHub', href: profile.github && `https://github.com/${profile.github}` },
  {
    name: 'LinkedIn',
    href: profile.linkedin && `https://www.linkedin.com/in/${profile.linkedin}`,
  },
  { name: 'Instagram', href: profile.instagram && `https://www.instagram.com/${profile.instagram}` },
  { name: 'Email', href: profile.email && `mailto:${profile.email}` },
].filter((link) => link.href)

const Footer = () => {
  return (
    <StyledFooter>
      <Container className="inner">
        <Logo size={15} />
        <p className="copyright">
          © {new Date().getFullYear()} {profile.name}
        </p>
        <ul className="links">
          {LINKS.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                {...(link.href.startsWith('http')
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : {})}
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </StyledFooter>
  )
}

export default Footer

const StyledFooter = styled.footer`
  padding: 48px 0 56px;
  background-color: ${({ theme }) => theme.colors.panel};

  .inner {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .copyright {
    margin: 0;
    font-size: 14px;
    line-height: 1.2;
    color: ${({ theme }) => theme.colors.sub};
  }

  .links {
    display: flex;
    gap: 20px;
    margin: 0;
    padding: 0;
    list-style: none;

    a {
      font-size: 14px;
      font-weight: 500;
      line-height: 1.2;
      color: ${({ theme }) => theme.colors.sub};
      text-decoration: none;

      &:hover {
        color: ${({ theme }) => theme.colors.ink};
        text-decoration: underline;
      }

      &:focus-visible {
        outline: 2px solid ${({ theme }) => theme.colors.blue};
        outline-offset: 2px;
        border-radius: 4px;
      }
    }
  }

  ${respondMobile} {
    padding: 32px 0 40px;
  }
`
