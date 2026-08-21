import { COLOR_SET } from './constants'

export const getColorClassByName = (name: string): string => {
  try {
    let sum = 0
    name.split('').forEach((alphabet) => (sum = sum + alphabet.charCodeAt(0)))
    const colorKey = sum.toString(16)?.[sum.toString(16).length - 1].toUpperCase()
    return COLOR_SET[colorKey]
  } catch {
    return COLOR_SET['0']
  }
}
