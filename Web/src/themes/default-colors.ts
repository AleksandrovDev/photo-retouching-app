export type ColorCode = 'white'
  | 'whiteDark'
  | 'dark'
  | 'accentBlue'
  | 'textDark'

export const colors: {[key in ColorCode]: string} = {
  white: '#ffffff',
  whiteDark: '#aaaaaa',
  dark: '#02131f',
  accentBlue: '#1e81b0',
  textDark: '#4e4e52',
}