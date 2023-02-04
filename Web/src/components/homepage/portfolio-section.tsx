import { Box, Typography } from '@mui/material';
import React from 'react';
import { ViewPortContainer } from '../viewport-container';
import portfolioPicture from '../../media/pictures/IMG_9091.JPG';
import { PortfolioMenu } from '../portfolio-menu';
import { PORTFOLIO_MENU_ITEMS } from '../../constants';

export function PortfolioSection() {
	return (
			<ViewPortContainer picture={portfolioPicture}>
				<Box
					style={{
						position: 'absolute',
						margin: '2% 28%',
						width: '44%',
					}}
				>
					<Typography
						variant='h1'
						color={'primary.main'}
					>
						Portfolio
					</Typography>
				</Box>
				<PortfolioMenu menuItems={PORTFOLIO_MENU_ITEMS} />
			</ViewPortContainer>
	);
}
