import React, { createContext, useContext, useState } from 'react'
import { ThemeProvider as StyledThemeProvider } from 'styled-components'
import type { SchemeType } from 'src/types'
import { createTheme } from 'src/styles/theme'
import { CONFIG } from 'src/config'

type ThemeContextValue = {
  scheme: SchemeType
  setScheme: (scheme: SchemeType) => void
}

const ThemeContext = createContext<ThemeContextValue>({
  scheme: 'dark',
  setScheme: () => {},
})

export const useScheme = (): [SchemeType, (s: SchemeType) => void] => {
  const { scheme, setScheme } = useContext(ThemeContext)
  return [scheme, setScheme]
}

const getInitialScheme = (): SchemeType => {
  const saved = localStorage.getItem('scheme') as SchemeType | null
  if (saved === 'light' || saved === 'dark') return saved
  if (CONFIG.blog.scheme === 'dark' || CONFIG.blog.scheme === 'light') {
    return CONFIG.blog.scheme
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [scheme, setSchemeState] = useState<SchemeType>(getInitialScheme)

  const setScheme = (s: SchemeType) => {
    localStorage.setItem('scheme', s)
    setSchemeState(s)
  }

  const theme = createTheme({ scheme })

  return (
    <ThemeContext.Provider value={{ scheme, setScheme }}>
      <StyledThemeProvider theme={theme}>
        {children}
      </StyledThemeProvider>
    </ThemeContext.Provider>
  )
}
