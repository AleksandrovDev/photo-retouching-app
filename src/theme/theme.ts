import { createTheme, responsiveFontSizes } from "@mui/material/styles";

const mainTextColor = '#ffffff';
const secondaryColor = '#C69660'

let theme = createTheme({
  palette: {
    primary: {
      main: mainTextColor,
    },
    secondary: {
      main: secondaryColor
    }
  },
  typography: {
    fontFamily: 'LibreBaskerville-Regular',
    h1: {
      color: mainTextColor,
      fontSize: '3.3rem',
      letterSpacing: '.3rem',
      fontWeight: 'normal'
    },
    h5: {
      color: mainTextColor,
      flexGrow: 1,
      fontWeight: 700,
      letterSpacing: '.3rem',
      textDecoration: 'none',
      fontSize: '1.3em'
    },
    h6: {
      color: mainTextColor,
      fontWeight: 400,
      letterSpacing: '.4rem',
      textDecoration: 'none',
      fontSize: '0.8em'
    },
  }
})

export default theme = responsiveFontSizes(theme);