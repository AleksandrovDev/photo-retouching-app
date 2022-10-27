import { Box, Button, Menu, MenuItem, Typography } from '@mui/material';
import React, { useState } from 'react';
import { ViewPortContainer } from '../ViewPortContainer';
import portfolioPicture from '../../IMG_9091.JPG';
import { PortfolioMenu } from '../PortfolioMenu';
import { ImageSlider } from '../portfolio-page/ImageSlider';

export function HomePagePortfolio() {
	const portfolioMenuItems = ['Overview', 'Retouch', 'Blog'];

	
	return (<>
		<ViewPortContainer picture={portfolioPicture}>
			<div
				className='TextOnPicture'
				style={{
					position: 'absolute',
					margin: '2% 28%',
					width: '44%',
				}}
			>
				<Typography
					variant='h1'
					color={'white'}
					fontSize={'40px'}
					fontFamily={'futura-pt'}
					letterSpacing={'0.4em'}
				>
					Portfolio
				</Typography>
			</div>
			<PortfolioMenu menuItems={portfolioMenuItems}/>
		</ViewPortContainer>
		<ViewPortContainer>
			<ImageSlider />
		</ViewPortContainer>
		</>
	);
}
