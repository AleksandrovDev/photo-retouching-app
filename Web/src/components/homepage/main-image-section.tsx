import React, { useState } from 'react';
import { ViewPortContainer } from '../viewport-container';
import { homepagePictures } from '../../media/homepage-pictures';
import { Box, Button } from '@mui/material';
import KeyboardArrowLeftIcon from '@mui/icons-material/KeyboardArrowLeft';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import { WithFadeEffectOnAppearChildren } from '../shared/HOCs/with-fade-effect-on-appear';
import { HomepageButtons } from './homepage-buttons';

enum Direction {
	LEFT = 'left',
	RIGHT = 'right',
}

export function MainImageSection() {
	// TODO: Add logger for whoole app, to disable logs in PROD
	console.log('rendering main image section');

	const [backgroundPictureIndex, setBackgroundPictureIndex] = useState(0);

	const preloadedNextImage =
		backgroundPictureIndex === homepagePictures.length - 1
			? ''
			: homepagePictures[backgroundPictureIndex + 1];

	const preloadedPreviousImage =
		backgroundPictureIndex === 0
			? homepagePictures[homepagePictures.length - 1]
			: homepagePictures[backgroundPictureIndex - 1];

	function handleArrowClick(direction: Direction) {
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

	React.useEffect(() => {
		console.log('use effect');
		const timerId = setInterval(() => handleArrowClick(Direction.RIGHT), 5000);

		return () => clearInterval(timerId);
	}, []);
	// make sure that it starts loading after first image

	return (
		<ViewPortContainer
			backgroundPicture={homepagePictures[backgroundPictureIndex]}
			preloadedImages={[preloadedNextImage, preloadedPreviousImage]}
		>
			<WithFadeEffectOnAppearChildren>
				<>
					{/* <Button>asdas</Button> */}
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
						<HomepageButtons/>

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
}
