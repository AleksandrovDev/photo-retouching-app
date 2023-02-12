import { Box, Button, Typography } from '@mui/material';
import React from 'react';
import { Link as RouterLink } from 'react-router-dom';

function HorizontalMenu({ pages, justifyContent, buttonColor, currentPage }) {
	console.log('Horizontal menu rendering')
	return (
		<Box
			sx={{
				flexGrow: 1,
				display: (theme) => ({
					display: 'flex',
					[theme.breakpoints.down('md')]: {display: 'none' }}),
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
					sx={{ my: 1, display: 'block' }}
				>
					<Typography
						color={(theme) => page.name === currentPage ? theme.palette.accent.main : ''}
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

export default React.memo(HorizontalMenu);
