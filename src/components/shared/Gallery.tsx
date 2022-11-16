import { ImageList, ImageListItem } from '@mui/material';
import React from 'react';
import { GalleryImage } from './GalleryImage';

function Gallery({ pictures, backdropHandler }) {
	console.log('Gallery rendering')
	return (
		<ImageList
			variant='masonry'
			cols={5}
			gap={8}
			sx={{ width: '70%' }}
		>
			{pictures.map((item) => (
				<GalleryImage image={item} backdropHandler={backdropHandler}/>
			))}
		</ImageList>
	);
}

export default React.memo(Gallery);
