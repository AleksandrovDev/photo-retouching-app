import { ImageList, useMediaQuery, useTheme } from '@mui/material';
import React from 'react';
import { Photo } from '../../business/photos/photo';
import { GalleryImage } from './gallery-image';

interface GalleryProps {
	images: Photo[];
	onImageClick: (image: Photo) => void;
}

// TODO: Implement infinite scrolling in gallery
// TODO: Add loading line at the top
// TODO: Show loading and block UI untill first photo is ready

export const Gallery = React.memo(
	({ images, onImageClick }: GalleryProps) => {
		console.debug('Gallery rendering');
		const theme = useTheme();
		const lgLess = useMediaQuery(theme.breakpoints.down('lg'));
		const mdLess = useMediaQuery(theme.breakpoints.down('md'));
		// TODO: Add loading by parts
		// TODO: Investigate why the first image is a little bit on top
		// TODO: Hide X buttons while there is no images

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
						backgroundColor: 'white'
					}}
				>
					{images.length
						? images // Maybe pass here only loaded images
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
						: []}
				</ImageList>
			</>
		);
	}
);
