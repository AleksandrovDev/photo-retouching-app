import { Box, Button } from '@mui/material';
import React, { useRef, useState } from 'react';
import { homepagePictures } from '../../media/homepage-pictures';
import { ViewPortContainer } from '../viewport-container';
import { WithFadeEffectOnAppearChildren } from './HOCs/with-fade-effect-on-appear';
import KeyboardArrowLeftIcon from '@mui/icons-material/KeyboardArrowLeft';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';

enum Direction {
	LEFT = 'left',
	RIGHT = 'right',
}
// TODO: Change direction of the slideshow when clicking on corresponding button
// TODO: Wait for first image loading before starting transitions and check for other images loading
// maybe to show spinner to not block the render

//TODO: Increase delay on first loading, because we got white screen when it is already changing but image not lodaded yet
export const ViewPortSlideShow = ({ children }) => {
	const [backgroundPictureIndex, setBackgroundPictureIndex] = useState(0);
	const [direction, setDirection] = useState(Direction.RIGHT);
	const timerId = useRef(null);

	const preloadedNextImage =
		backgroundPictureIndex === homepagePictures.length - 1
			? ''
			: homepagePictures[backgroundPictureIndex + 1];

	const preloadedPreviousImage =
		backgroundPictureIndex === 0
			? homepagePictures[homepagePictures.length - 1]
			: homepagePictures[backgroundPictureIndex - 1];

	function changePhoto(direction: Direction) {
		if (direction === Direction.LEFT) {
			setBackgroundPictureIndex((index) =>
				index === 0 ? homepagePictures.length - 1 : index - 1
			);
		} else {
			setBackgroundPictureIndex((index) =>
				index === homepagePictures.length - 1 ? 0 : index + 1
			);
		}
	}

	function handleArrowClick(direction: Direction) {
		changePhoto(direction);
		clearInterval(timerId.current);
		setDirection(direction);
	}

	// TODO: Add debounce on arrow click
	React.useEffect(() => {
		console.debug('use effect');
		timerId.current = setInterval(() => changePhoto(direction), 3500);

		return () => clearInterval(timerId.current);
	}, [direction]);
	// make sure that it starts loading after first image

	return (
		<ViewPortContainer
			backgroundPicture={homepagePictures[backgroundPictureIndex]}
			preloadedImages={[preloadedNextImage, preloadedPreviousImage]}
		>
			<WithFadeEffectOnAppearChildren>
				<>
					<Box // align arrows always in center
						position={'absolute'}
						padding={{ xs: 'auto', md: 'auto' }}
						width={'100%'}
						justifyContent='space-between'
						display={'flex'}
						height={'100vh'}
						alignItems={'center'}
					>
						<Button
							onClick={() => handleArrowClick(Direction.LEFT)}
							sx={{ height: 'fit-content' }}
						>
							<KeyboardArrowLeftIcon
								color='primary'
								sx={{ fontSize: '3em' }}
							></KeyboardArrowLeftIcon>
						</Button>
						{children}

						<Button
							onClick={() => handleArrowClick(Direction.RIGHT)}
							sx={{ height: 'fit-content' }}
						>
							<KeyboardArrowRightIcon
								color='primary'
								sx={{ direction: 'rtl', fontSize: '3em' }}
							></KeyboardArrowRightIcon>
						</Button>
					</Box>
				</>
			</WithFadeEffectOnAppearChildren>
		</ViewPortContainer>
	);
};
