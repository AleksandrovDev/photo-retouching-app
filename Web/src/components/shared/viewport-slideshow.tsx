import { Box, Button } from '@mui/material';
import React, { useRef, useState } from 'react';
import { homepageImages } from '../../media/homepage-images';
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

//TODO: Don't run transition before image is ready
//TODO: Fix slideshow stopping stopping on left arrow click
//TODO: Add loading spinner or something to show untill first image loading in case of redirecting from another page

// Load first image and remove spinner, start loading other images but show loading wpinner if they are not ready yet

//TODO: Increase delay on first loading, because we got white screen when it is already changing but image not lodaded yet
export const ViewPortSlideShow = ({ children }) => {
	const [backgroundImageIndex, setBackgroundImageIndex] = useState(0);
	const [direction, setDirection] = useState(Direction.RIGHT);
	const [isMainImagePreloaded, setIsMainImagePreloaded] = useState(false);
	const timerId = useRef(null);

	const preloadedNextImage =
		backgroundImageIndex === homepageImages.length - 1
			? ''
			: homepageImages[backgroundImageIndex + 1];

	const preloadedPreviousImage =
		backgroundImageIndex === 0
			? homepageImages[homepageImages.length - 1]
			: homepageImages[backgroundImageIndex - 1];

	function changePhoto(direction: Direction) {
		if (direction === Direction.LEFT) {
			setBackgroundImageIndex((index) =>
				index === 0 ? homepageImages.length - 1 : index - 1
			);
		} else {
			setBackgroundImageIndex((index) =>
				index === homepageImages.length - 1 ? 0 : index + 1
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
		console.debug('Use effect for setting interval in slideshow');
		if (isMainImagePreloaded) {
			timerId.current = setInterval(() => changePhoto(direction), 3500);
		}

		return () => clearInterval(timerId.current);
	}, [direction, isMainImagePreloaded]);

	return (
		<ViewPortContainer
			backgroundImageUrl={homepageImages[backgroundImageIndex]}
			preloadedImageUrls={[preloadedNextImage, preloadedPreviousImage]}
			onMainImageLoaded={setIsMainImagePreloaded}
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
