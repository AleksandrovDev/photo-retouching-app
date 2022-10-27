import { Box } from '@mui/material';
import React from 'react';
import { PortfolioMenuItem } from './MenuItem';

export function PortfolioMenu({menuItems}) {
  return (
    <Box
				position={'absolute'}
				marginTop={'20%'}
				flexDirection={'column'}
				display='flex'
				width={'100%'}
        alignItems={'center'}
			>
				{menuItems.map((item) => (
          <PortfolioMenuItem itemName={item}/>
				))}
			</Box>
  )
}