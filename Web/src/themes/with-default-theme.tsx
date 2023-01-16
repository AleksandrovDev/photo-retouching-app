import React from 'react'
import { ScopedCssBaseline } from "@mui/material"
import { ThemeProvider } from "@mui/material/styles"
import theme from "./theme"

export const withDefaultTheme = <P extends {}>(Component: React.ComponentType<P>) => (props: P) => {
  return <ThemeProvider theme={theme}>
    <ScopedCssBaseline>
      <Component {...props} />
    </ScopedCssBaseline>
  </ThemeProvider>
}
