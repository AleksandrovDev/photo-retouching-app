export type ColorCode = 'white'
  | 'dark'
  | 'accentBlue'
  | 'textDark'

export const colors: {[key in ColorCode]: string} = {
  white: '#ffffff',
  dark: '#02131f',
  accentBlue: '#1e81b0',
  textDark: '#4e4e52',
}