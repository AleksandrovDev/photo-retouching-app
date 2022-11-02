import { Box, ImageList, ImageListItem, Typography } from '@mui/material';
import image from '../../IMG_0337.jpg';
import React from 'react';

export function ImagesGallerySlider({onClick, photos}) {
	return (
		<Box
			marginLeft={'1%'}
			style={{ width: '100%', display: 'flex', justifyContent: 'center', height: '100%' }}
		>
			<ImageList cols={8} gap={0} rowHeight={60} sx={{width: '70%', justifyItems: 'center', height: '100%', marginBlockStart: '0em'}}>
				{photos.map((i) => 
					(<ImageListItem onClick={() => onClick(i)}>
						<img src={i.after} style={{objectFit: 'contain', height: '100%', width: '100%'}} loading={'lazy'}></img>
					</ImageListItem>)
				)}
			</ImageList>
		</Box>
	);
}
