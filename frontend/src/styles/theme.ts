import type { DefaultTheme } from 'styled-components'
import { colors } from './colors'
import { variables } from './variables'
import { zIndexes } from './zIndexes'
import type { SchemeType } from 'src/types'

type Options = {
  scheme: SchemeType
}

export const createTheme = (options: Options): DefaultTheme => ({
  scheme: options.scheme,
  colors: colors[options.scheme] as DefaultTheme['colors'],
  variables,
  zIndexes,
})
