import { Box, Button, useMediaQuery, useTheme } from '@mui/material';
import React from 'react';
import { PAGES } from '../../constants';
import { Link as RouterLink } from 'react-router-dom';

export const HomepageButtons = () => {
	const theme = useTheme();
	const smallScreen = useMediaQuery(theme.breakpoints.down('md'));

	return (
		<Box
			display={'flex'}
			flexDirection='column-reverse'
			sx={{ display: smallScreen ? 'flex' : 'none' }}
		>
			{PAGES.map((page) => (
				<Button
					component={RouterLink}
					to={page.href}
					key={page.name}
					variant='contained' 
					sx={{
						margin: '5%',
						backgroundColor: '#55555555',
						color: 'white',
					}}
				>
					{page.name}
				</Button>
			))}
			;
		</Box>
	);
};
