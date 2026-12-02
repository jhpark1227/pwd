import logoUrl from 'src/assets/logo.svg'
import { CONFIG } from 'src/config'

type Props = {
  /** 글자 크기 기준(px). 헤더 24, 모바일 헤더 22, 푸터 15. */
  size: number
  className?: string
}

// logo.svg는 24px 글자 기준으로 66×29 크기다.
const Logo = ({ size, className }: Props) => (
  <img
    className={className}
    src={logoUrl}
    alt={CONFIG.blog.title}
    width={Math.round((66 * size) / 24)}
    height={Math.round((29 * size) / 24)}
  />
)

export default Logo
