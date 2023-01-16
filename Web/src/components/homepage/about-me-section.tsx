import { Box, Stack, Typography } from '@mui/material';
import React from 'react';
import { ViewPortContainer } from '../viewport-container';
import photo from '../../media/pictures/IMG_9042.JPG';

export function AboutMeSection() {
	return (
		<ViewPortContainer>
			<Stack
				direction={{ xs: 'column', md: 'row' }}
				color={'secondary.main'}
				justifyContent={'space-between'}
				alignItems={'center'}
				width={{ xs: '100%', md: '80%' }}
				height={'80%'}
				padding={{ md: '5% 10%' }}
				display='flex'
				textAlign={'center'}
			>
				<Box
					width={{ xs: '90%', md: '30%' }}
					margin={'5% 0%'}
					style={{
						marginRight: '1%',
						overflowWrap: 'break-word',
						hyphens: 'auto',
					}}
				>
					<Typography variant='h1'>About me</Typography>
					<Typography variant='body1'>
						Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis sed est vel purus fringilla malesuada. Proin
						ornare est sed mauris varius, non posuere mi sagittis. Duis id turpis odio. In in lacinia purus. Sed sit
						amet lorem efficitur, ultrices sem et, venenatis lectus. Morbi suscipit bibendum justo vel fermentum.
						Phasellus facilisis tortor orci, vel viverra sapien dignissim a. Praesent urna nisi, porta ac ipsum non,
						elementum molestie tellus. Donec fermentum tellus eu malesuada accumsan. Duis vel consectetur odio. Cras
						pretium arcu vitae tortor egestas ultricies. Vivamus nec vulputate magna, vitae porttitor urna. Nulla rutrum
						eu lectus a tincidunt.
					</Typography>
				</Box>
				<Box
					width={{ xs: '100%', md: '50%' }}
					height={'100%'}
				>
					<img
						alt='aboutMe'
						src={photo}
						style={{
							width: '100%',
							height: '100%',
							objectFit: 'cover',
							objectPosition: 'top',
							overflow: 'hidden',
							boxShadow: '3px 3px 10px grey',
						}}
					></img>
				</Box>
			</Stack>
		</ViewPortContainer>
	);
}
