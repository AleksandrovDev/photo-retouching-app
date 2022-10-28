import { createTheme, responsiveFontSizes } from '@mui/material/styles';
import React from 'react';
import { Link as RouterLink, LinkProps as RouterLinkProps } from 'react-router-dom';
import { LinkProps } from '@mui/material/Link';

const mainTextColor = '#ffffff';
const secondaryColor = '#C69660';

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
	}
);

let theme = createTheme({
	palette: {
		primary: {
			main: mainTextColor,
		},
		secondary: {
			main: secondaryColor,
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
			flexGrow: 1,
			fontWeight: 700,
			letterSpacing: '.3rem',
			textDecoration: 'none',
			fontSize: '1.3em',
		},
		h6: {
			color: mainTextColor,
			fontWeight: 400,
			letterSpacing: '.4rem',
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
      defaultProps: {
        LinkComponent: LinkBehavior,
      },
    },
  }
});

export default theme = responsiveFontSizes(theme);
