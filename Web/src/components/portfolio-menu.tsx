import { Box } from '@mui/material';
import React from 'react';
import { MenuItem } from '../constants';
import { PortfolioMenuItem } from './menu-item';

export function PortfolioMenu({menuItems}) {
  return (
    <Box
				position={'absolute'}
				marginTop={'20%'}
				flexDirection={'column'}
				display='flex'
				width={'100%'}
        alignItems={'center'}
				sx={{
					marginTop: {xs: '45%', sm: '35%', md: '25%', lg: '20%'}
				}}
			>
				{menuItems.map((item: MenuItem) => (
          <PortfolioMenuItem item={item} key={item.name}/>
				))}
			</Box>
  )
}