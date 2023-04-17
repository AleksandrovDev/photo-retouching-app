import { createTheme, responsiveFontSizes } from '@mui/material/styles';
import React from 'react';
import {
  Link as RouterLink,
  LinkProps as RouterLinkProps,
} from 'react-router-dom';
import { LinkProps } from '@mui/material/Link';
import { ImageListItemBarProps } from '@mui/material';
import { colors } from './default-colors';

const LinkBehavior = React.forwardRef<
  HTMLAnchorElement,
  Omit<RouterLinkProps, 'to'> & { href: RouterLinkProps['to'] }
>((props, ref) => {
  const { href, ...other } = props;
  return (
    <RouterLink
      ref={ref}
      to={href}
      {...other}
    />
  );
});

declare module '@mui/material/styles' {
  interface Palette {
    accent: Palette['primary'];
  }
  interface PaletteOptions {
    accent: PaletteOptions['primary'];
  }
}

let defaultTheme = createTheme({
  spacing: 4,
  palette: {
    // mode: 'dark',
    primary: {
      main: colors.white,
      dark: colors.whiteDark,
    },
    secondary: {
      main: colors.textDark,
    },
    accent: {
      main: colors.accentBlue,
    },
    // background: {
    // 	default: colors.dark,
    // },
    text: {
      primary: colors.textDark,
    },
  },
  breakpoints: {
    values: {
      xl: 1440,
      lg: 1024,
      md: 720,
      sm: 600,
      xs: 400,
    },
  },
  typography: {
    fontFamily: 'LibreBaskerville-Regular',
    fontSize: 20,
    h1: {
      fontSize: '3.3rem',
      letterSpacing: '.3rem',
      fontWeight: 'normal',
      textAlign: 'center',
      marginBottom: '1rem',
      marginTop: '1rem',
      textTransform: 'uppercase',
    },
    h2: {
      fontSize: '3rem',
      letterSpacing: '.3rem',
      fontWeight: 'normal',
      textAlign: 'center',
      marginBottom: '1rem',
    },
    h3: {
      fontSize: '2rem',
      letterSpacing: '.3rem',
      fontWeight: 'normal',
      textAlign: 'center',
      marginBottom: '1rem',
    },
    h4: {
      fontSize: '1.5rem',
      letterSpacing: '.3rem',
      fontWeight: 'normal',
      textAlign: 'center',
    },
    h5: {
      fontWeight: 'normal',
      letterSpacing: '.3rem',
      textDecoration: 'none',
      fontSize: '1.3em',
    },
    h6: {
      fontWeight: 'normal',
      letterSpacing: '.4rem',
      textDecoration: 'none',
      fontSize: '0.8em',
    },
    body1: {
      fontWeight: 400,
      letterSpacing: '.1rem',
      textDecoration: 'none',
      fontSize: '0.8em',
    },
  },
  components: {
    MuiLink: {
      defaultProps: {
        component: LinkBehavior,
      } as LinkProps,
    },
    MuiButtonBase: {
      styleOverrides: {
        root: {
          color: colors.accentBlue,
        },
      },
    },
    MuiImageListItemBar: {
      defaultProps: {
        sx: {
          fontSize: '0.1em',
        },
      } as ImageListItemBarProps,
    },
    MuiCheckbox: {
      styleOverrides: {
        root: {
          '&.Mui-checked': {
            color: colors.accentBlue,
          },
        },
      },
    },
    MuiToolbar: {
      styleOverrides: {
        dense: {
          minHeight: 'auto',
        },
      },
    },
    MuiTabs: {
      styleOverrides: {
        scroller: {
          overflow: 'visible!important',
        },
        indicator: {
          backgroundColor: colors.accentBlue,
        },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: {
          '&.Mui-selected': {
            color: colors.accentBlue,
          },
        },
      },
    },
    MuiListSubheader: {
      styleOverrides: {
        root: {
          padding: 0,
          margin: 10,
          width: 'auto',
          fontSize: '1.5m',
          whiteSpace: 'nowrap',
        },
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          '&.Mui-selected': {
            backgroundColor: colors.whiteDark,
          },
        },
      },
    },
    MuiSvgIcon: {
      styleOverrides: {
        root: {
          width: '0.5em',
          height: '0.5em',
        },
      },
    },
  },
});

export default defaultTheme = responsiveFontSizes(defaultTheme);
