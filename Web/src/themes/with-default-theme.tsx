import React from 'react'
import { ScopedCssBaseline } from "@mui/material"
import { ThemeProvider } from "@mui/material/styles"
import defaultTheme from "./theme"

export const withDefaultTheme = <P extends {}>(Component: React.ComponentType<P>) => (props: P) => {
  return <ThemeProvider theme={defaultTheme}>
    <ScopedCssBaseline>
      <Component {...props} />
    </ScopedCssBaseline>
  </ThemeProvider>
}
