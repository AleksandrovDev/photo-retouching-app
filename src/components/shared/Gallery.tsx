import { ImageList, useMediaQuery } from '@mui/material';
import React from 'react';
import { Photo } from '../../photos/zippedPhotos/parsedPhotos';
import { GalleryImage } from './GalleryImage';

function Gallery({ pictures, backdropHandler }) {
	console.log('Gallery rendering')
	const matches = useMediaQuery('(min-width:800px)');

	return (
		<ImageList
			variant='masonry'
			cols={matches ? 5 : 2}
			gap={8}
			sx={{m: 0}}
		>
			{pictures.map((item: Photo) => (
				<GalleryImage image={item} backdropHandler={backdropHandler}/>
			))}
		</ImageList>
	);
}

export default React.memo(Gallery);
