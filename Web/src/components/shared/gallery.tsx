import { ImageList, useMediaQuery, useTheme } from '@mui/material';
import React from 'react';
import { Photo } from '../../business/photos/photo';
import { GalleryImage } from './gallery-image';

interface GalleryProps {
	pictures: Photo[];
	onImageClick: (image: Photo) => void;
}

// TODO: Fix displaying gallery and image comparison in safari
// TODO: Add scroll into view in bottom gallery when open image in fullscreen mode

export const Gallery = React.memo(
	({ pictures, onImageClick }: GalleryProps) => {
		console.debug('Gallery rendering');
		const theme = useTheme();
		const lgLess = useMediaQuery(theme.breakpoints.down('lg'));
		const mdLess = useMediaQuery(theme.breakpoints.down('md'));
		// TODO: Add loading by parts
		// TODO: Investigate why the first image is a little bit on top
		// TODO: Hide X buttons while there is no pictures

		return (
			<>
				<ImageList
					component={'div'}
					variant='masonry'
					cols={mdLess ? 2 : lgLess ? 3 : 4}
					gap={0}
					sx={{
						m: 0,
						overflow: 'hidden',
						padding: lgLess ? '0' : '2%',
					}}
				>
					{pictures.length
						? pictures
								.sort((a, b) => a.order - b.order)
								.map((image: Photo, index) => {
									return (
										<GalleryImage
											image={image}
											key={image.id + index}
											onIconClick={onImageClick}
										/>
									);
								})
						: 'No available pictures'}
				</ImageList>
			</>
		);
	}
);
