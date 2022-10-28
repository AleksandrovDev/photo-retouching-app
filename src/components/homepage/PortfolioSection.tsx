import { Typography } from '@mui/material';
import React from 'react';
import { ViewPortContainer } from '../ViewPortContainer';
import portfolioPicture from '../../IMG_9091.JPG';
import { PortfolioMenu } from '../PortfolioMenu';

export function PortfolioSection() {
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
		</>
	);
}
