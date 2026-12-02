import { colors } from './colors'
import { shadows } from './shadows'
import { variables } from './variables'
import { zIndexes } from './zIndexes'

export const theme = {
  colors,
  shadows,
  variables,
  zIndexes,
  fontFamily:
    "'Pretendard', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif",
}

export type AppTheme = typeof theme
