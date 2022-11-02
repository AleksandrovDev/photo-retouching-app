import { ThemeProvider } from '@emotion/react';
import { Grid, Box } from '@mui/material';
import React from 'react';
import { HorizontalMenu } from '../components/homepage/HorizontalMenu';
import { Gallery } from '../components/portfolio-page/Gallery';
import { Logo } from '../components/shared/Logo';
import theme from '../theme/theme';

export function PortfolioPage() {
	const pages = [
		{ name: 'About Me', href: '/about' },
		{ name: 'Contacts', href: '/contacts' },
		{ name: 'Blog', href: '/blog' },
		{ name: 'Portfolio', href: '/portfolio' },
	];

	return (
		<ThemeProvider theme={theme}>
			<Grid
				container
				sx={{ color: 'primary.main',
			height: '8vh' }}
			>
				<Grid
					md={4}
					xs={12}
					sx={{ backgroundColor: 'black' }}
				>
					<Box
						display={'flex'}
						justifyContent={'center'}
						height={'100%'}
					>
						<Logo />
					</Box>
				</Grid>
				<Grid
					md={8}
					xs={12}
					sx={{ backgroundColor: 'black', textAlign: 'center' }}
				>
					<HorizontalMenu
						pages={pages}
						justifyContent={'flex-start'}
						buttonColor={'secondary'}
					/>
				</Grid>
			</Grid>
			<Gallery />
		</ThemeProvider>
	);
}
