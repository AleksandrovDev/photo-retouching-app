import { ImageList, ImageListItem, ImageListItemBar, makeStyles, Typography } from '@mui/material';
import React from 'react';
import image from '../../photos/after1.jpg';

const imageListSxStyles = {
	marginBlockStart: '1em',
	'& .MuiImageListItemBar-title': {
		fontSize: '17px',
	},
	'& .MuiImageList-standard': {
		marginBlockStart: '0em',
	},
};

export function CategorySideSlider() {
	const images = [image, image, image, image, image, image, image, image];
	return (
		<ImageList
			cols={1}
			rowHeight={150}
			sx={imageListSxStyles}
			style={{ height: '100%' }}
		>
			{images.map((i) => (
				<ImageListItem rows={1}>
					<ImageListItemBar title={'Category'}></ImageListItemBar>
					<img
						loading='lazy'
						src={i}
						style={{ objectFit: 'cover', height: '100%' }}
					></img>
				</ImageListItem>
			))}
		</ImageList>
	);
}
