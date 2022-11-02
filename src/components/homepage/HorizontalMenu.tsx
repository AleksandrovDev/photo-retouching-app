import { Box, Button, Link, Typography } from '@mui/material';
import React from 'react';
import { Link as RouterLink } from 'react-router-dom';

export function HorizontalMenu({ pages, justifyContent, buttonColor }) {
	return (
		<Box
			sx={{
				flexGrow: 1,
				display: { xs: 'none', md: 'flex' },
				flexDirection: 'row-reverse',
				mr: 1,
				justifyContent: { justifyContent },
			}}
		>
			{pages.map((page) => (
					<Button
					component={RouterLink}
					to={page.href}
					key={page.name}
						color={buttonColor}
						sx={{ my: 2, display: 'block' }}
					>
						<Typography
							variant='h6'
							letterSpacing={'0.3rem'}
						>
							{page.name}
						</Typography>
					</Button>
			))}
		</Box>
	);
}
