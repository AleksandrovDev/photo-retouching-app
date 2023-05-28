import { Box, Stack } from '@mui/material';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Photo } from '../../business/photos/photo';
import { API_URL } from '../../constants';
import { scrollIntoView } from 'seamless-scroll-polyfill';

// TODO: Add loading spinner for the images in the bottom gallery
// And for all images, mayve create wrapper to reuse

interface BottomGallerySliderProps {
	photos: Photo[];
	onClickHandler: (photo: Photo) => void;
	selectedPhoto: Photo;
}

export const BottomGallerySlider = React.memo(function ({
	photos,
	onClickHandler,
	selectedPhoto,
}: BottomGallerySliderProps) {
	console.debug('Bottom gallery render');

	const [isLoaded, setIsLoaded] = useState(false);
	const ref = useRef(null);

	const scrollToImage = useCallback(() => {
		scrollIntoView(ref.current, {
			behavior: 'smooth',
			inline: 'center',
			block: 'center',
		});
	}, []);

	// TODO: replace it with event handler, this is after user click
	useEffect(() => {
		console.log('Scrolling into view', isLoaded);
		if (isLoaded) {
			scrollToImage();
		}
	}, [selectedPhoto, isLoaded]);

	return (
		<Stack
			height={'80%'}
			direction='row'
			spacing={1}
			style={{
				overflowX: 'hidden',
				overflowY: 'hidden',
			}}
		>
			{photos.map((photo) => {
				const isSelected = selectedPhoto.id === photo.id;

				return (
					<Box
						border={isSelected ? '1px solid white' : 'none'}
						height={'100%'}
						overflow={'hidden'}
						minWidth={'fit-content'}
						key={photo.id}
					>
						<img
							alt={photo.name}
							ref={isSelected ? ref : null}
							onClick={(e) => {
								e.stopPropagation();
								onClickHandler(photo);
							}}
							onLoad={() => {
								setIsLoaded(true); // We should check it, now the first laoded image set state for whole gallery
								// but with this we fixed issue with scrollIntoview to the last value at start
							}}
							src={`${API_URL}/${photo.linkAfter}`}
							height={'100%'}
						></img>
					</Box>
				);
			})}
		</Stack>
	);
});
