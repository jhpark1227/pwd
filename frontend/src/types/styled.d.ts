import 'styled-components'
import type { SchemeType } from './index'
import type { ChatbotColors } from 'src/styles/chatbot'

type RadixColorScale = {
  gray1: string; gray2: string; gray3: string; gray4: string; gray5: string;
  gray6: string; gray7: string; gray8: string; gray9: string; gray10: string;
  gray11: string; gray12: string;
  blue1: string; blue2: string; blue3: string; blue4: string; blue5: string;
  blue6: string; blue7: string; blue8: string; blue9: string; blue10: string;
  blue11: string; blue12: string;
  red1: string; red2: string; red3: string; red4: string; red5: string;
  red6: string; red7: string; red8: string; red9: string; red10: string;
  red11: string; red12: string;
  green1: string; green2: string; green3: string; green4: string; green5: string;
  green6: string; green7: string; green8: string; green9: string; green10: string;
  green11: string; green12: string;
  indigo1: string; indigo2: string; indigo3: string; indigo4: string; indigo5: string;
  indigo6: string; indigo7: string; indigo8: string; indigo9: string; indigo10: string;
  indigo11: string; indigo12: string;
}

declare module 'styled-components' {
  export interface DefaultTheme {
    scheme: SchemeType
    colors: RadixColorScale
    chatbot: ChatbotColors
    variables: {
      breakpoint: number
      headerHeight: number
      paddingLg: number
      paddingMd: number
      widthLg: number
      widthMd: number
    }
    zIndexes: {
      dialog: number
      dropdownMenu: number
      header: number
      hoverCard: number
      dialogHoverCard: number
      chatbot: number
    }
  }
}
