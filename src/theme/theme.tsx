import { createTheme, responsiveFontSizes } from '@mui/material/styles';
import React from 'react';
import { Link as RouterLink, LinkProps as RouterLinkProps } from 'react-router-dom';
import { LinkProps } from '@mui/material/Link';
import { ButtonProps, ImageListItemBarProps } from '@mui/material';

const mainTextColor = '#ffffff';
const secondaryColor = '#4e4e52';

const LinkBehavior = React.forwardRef<HTMLAnchorElement, Omit<RouterLinkProps, 'to'> & { href: RouterLinkProps['to'] }>(
	(props, ref) => {
		const { href, ...other } = props;
		return (
			<RouterLink
				ref={ref}
				to={href}
				{...other}
			/>
		);
	}
);

declare module '@mui/material/styles' {
	interface Palette {
		black: Palette['primary'];
	}
	interface PaletteOptions {
		black: PaletteOptions['primary'];
	}
}

declare module "@mui/material/IconButton" {
  interface IconButtonPropsColorOverrides {
    black: true;
  }
}

let theme = createTheme({
	spacing: 8,
	palette: {
		primary: {
			main: mainTextColor,
			contrastText: '#000000',
		},
		secondary: {
			main: secondaryColor,
		},
		black: {
			main: '#000000',
		},
	},
	typography: {
		fontFamily: 'LibreBaskerville-Regular',
		fontSize: 20,
		h1: {
			color: mainTextColor,
			fontSize: '3.3rem',
			letterSpacing: '.3rem',
			fontWeight: 'normal',
			textAlign: 'center',
		},
		h5: {
			color: mainTextColor,
			fontWeight: 700,
			letterSpacing: '.3rem',
			textDecoration: 'none',
			fontSize: '1.3em',
			textAlign: 'center',
		},
		h6: {
			fontWeight: 400,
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
					color: 'white',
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
	},
});

export default theme = responsiveFontSizes(theme);
