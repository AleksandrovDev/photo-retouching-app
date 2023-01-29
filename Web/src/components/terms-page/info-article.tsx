import { Typography, Box, Paper } from '@mui/material';
import React from 'react';

export const InfoArticle = (props) => {
	const orderedListItems = props.article.orderedList ? (
		<ol>
			{props.article.orderedList.map((item, index) => (
				<Typography variant='body2' key={index}>
					<li>{item}</li>
				</Typography>
			))}
		</ol>
	) : null;

	const unorderedListItems = props.article.unorderedList ? (
		<ul>
			{props.article.unorderedList.map((item, index) => (
				<Typography variant='body2' key={index}>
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
				sx={{ textTransform: 'uppercase' }}
			>
				{props.article.header}
			</Typography>
			<Box
				display={'flex'}
				justifyContent={'center'} 
			>
				{/* <Paper
					elevation={10}
					sx={{ display: 'flex', justifyContent: 'center', width: '60%' }}
				> */}
				<Box
					width={'70%'}
					display={'flex'}
					justifyContent={'flex-start'}
					// margin={5}
				>
					<Typography variant='body2'>{props.article.text}</Typography>
					{orderedListItems}
					{unorderedListItems}
				</Box>
				{/* </Paper> */}
			</Box>
		</>
	);
};
