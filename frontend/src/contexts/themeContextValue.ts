import { createContext, useContext } from 'react'
import type { SchemeType } from 'src/types'

export type ThemeContextValue = {
  scheme: SchemeType
  setScheme: (scheme: SchemeType) => void
}

export const ThemeContext = createContext<ThemeContextValue>({
  scheme: 'dark',
  setScheme: () => {},
})

export const useScheme = (): [SchemeType, (s: SchemeType) => void] => {
  const { scheme, setScheme } = useContext(ThemeContext)
  return [scheme, setScheme]
}
