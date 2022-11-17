import React, { useState } from 'react';
import { ViewPortContainer } from '../ViewPortContainer';
import backgroundInitialPicture from '../../IMG_0337.jpg';
import backgroundPicture2 from '../../IMG_9091.JPG';
import { Box, Button, Typography } from '@mui/material';
import KeyboardArrowLeftIcon from '@mui/icons-material/KeyboardArrowLeft';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import { Height } from '@mui/icons-material';

export function MainImageSection() {
	const homePagePictures = [backgroundInitialPicture, backgroundPicture2];
	const [backgroundPictureIndex, setBackgroundPicture] = useState(0);

	function onLeftArrowClick(direction) {
		console.log(direction)
		if (backgroundPictureIndex === 0) {
			const nextIndex = homePagePictures.length - 1;
			setBackgroundPicture(nextIndex);
		} else {
			setBackgroundPicture(backgroundPictureIndex - 1);
		}
	}

	function onRightArrowClick() {
		if (backgroundPictureIndex === homePagePictures.length - 1) {
			setBackgroundPicture(0);
		} else {
			setBackgroundPicture(backgroundPictureIndex + 1);
		}
	}

  return (
    <ViewPortContainer picture={homePagePictures[backgroundPictureIndex]}>
				<Box // align arrows always in center
					position={'absolute'}
					padding={{xs:'auto', md: 'auto'}}
					width={'100%'}
					justifyContent='space-between'
					display={'flex'}
					height={'100vh'}
					alignItems={'center'}
				>
					<Button onClick={() => onLeftArrowClick('left')} sx={{height: 'fit-content'}}>
						<KeyboardArrowLeftIcon
							color='primary'
							sx={{ fontSize: '3em' }}
						></KeyboardArrowLeftIcon>
					</Button>
					<Button onClick={onRightArrowClick} sx={{height: 'fit-content'}}>
						<KeyboardArrowRightIcon
							color='primary'
							sx={{ direction: 'rtl', fontSize: '3em' }}
						></KeyboardArrowRightIcon>
					</Button>
				</Box>
				<Box
					position='absolute'
					width={'100%'}
					justifyContent={'center'}
					color={'white'}
					sx={{ bottom: '2%' }}
				>
					<Typography variant='h6' align='center'>Retouch Type</Typography>
				</Box>
			</ViewPortContainer>
  )
}
