import { ImageList, useMediaQuery } from '@mui/material';
import React from 'react';
import { Photo } from '../portfolio-page/portfolio-page';
import { GalleryImage } from './GalleryImage';

function Gallery({ pictures, backdropHandler }) {
	console.log('Gallery rendering');
	const matches = useMediaQuery('(min-width:800px)');

	return (
		<ImageList
			variant='masonry'
			cols={matches ? 5 : 2}
			gap={8}
			sx={{m: 0}}
		>
			{pictures ? pictures.map((item: Photo, index) => (
				<GalleryImage key={item.linkAfter + item.linkBefore + index} image={item} backdropHandler={backdropHandler}/> // Fix key
			)) : 'No available pictures'}
		</ImageList>
	);
}

export default React.memo(Gallery);
