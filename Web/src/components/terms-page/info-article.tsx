import { Typography, Box, useTheme, useMediaQuery } from '@mui/material';
import React from 'react';

export const InfoArticle = (props) => {
	console.debug('Rendering info article');
	const theme = useTheme();
	const smallScreen = useMediaQuery(theme.breakpoints.down('md'));

	const orderedListItems = props.article.orderedList ? (
		<ol>
			{props.article.orderedList.map((item, index) => (
				<Typography
					variant='body2'
					key={index}
				>
					<li>{item}</li>
				</Typography>
			))}
		</ol>
	) : null;

	const unorderedListItems = props.article.unorderedList ? (
		<ul>
			{props.article.unorderedList.map((item, index) => (
				<Typography
					variant='body2'
					key={index}
				>
					<li>{item}</li>
				</Typography>
			))}
		</ul>
	) : null;

	return (
		<>
			<Typography
				variant='h5'
				textAlign={'center'}
				fontWeight={900}
				sx={{ textTransform: 'uppercase' }}
			>
				{props.article.header}
			</Typography>
			<Box
				display={'flex'}
				justifyContent={'center'}
			>
				<Box
					width={smallScreen ? '100%' : '70%'}
					display={'flex'}
					justifyContent={'flex-start'}
				>
					<Typography variant='body2'>{props.article.text}</Typography>
					{orderedListItems}
					{unorderedListItems}
				</Box>
			</Box>
		</>
	);
};
