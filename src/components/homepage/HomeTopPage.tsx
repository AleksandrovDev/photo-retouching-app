import React from 'react';
import { ViewPortContainer } from '../ViewPortContainer';
import mainPicture from '../../IMG_0337.jpg';
import { Box, Button, Typography } from '@mui/material';
import KeyboardArrowLeftIcon from '@mui/icons-material/KeyboardArrowLeft';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';

export function HomePageTop() {
  return (
    <ViewPortContainer picture={mainPicture}>
				<Box
					position={'absolute'}
					paddingTop='25%'
					width={'100%'}
					justifyContent='space-between'
					display={'flex'}
				>
					<Button>
						<KeyboardArrowLeftIcon
							color='primary'
							sx={{ fontSize: '3em' }}
						></KeyboardArrowLeftIcon>
					</Button>
					<Button>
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
					sx={{ bottom: '2%' }}
				>
					<Typography variant='h6'>Retouch Type</Typography>
				</Box>
			</ViewPortContainer>
  )
}
