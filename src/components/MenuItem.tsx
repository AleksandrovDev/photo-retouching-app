import { Box, Button, Typography } from '@mui/material';
import React, { useState } from 'react';

export function PortfolioMenuItem({ itemName }) {
  const [hrColor, setHrColor] = useState('grey')

	return (
		<Box width={'40%'} marginBottom={'1%'} display={'flex'} flexDirection={'column'}>
			<Button
				key={itemName}
        style={{ backgroundColor: 'transparent' }}
				onMouseEnter={() => setHrColor('white')}
				onMouseLeave={() => setHrColor('grey')}
			>
				<Typography
					variant='h5'
          fontWeight={'300'}
				>
					{itemName}
				</Typography>
			</Button>
			<hr color={hrColor} style={{marginTop: '-1%', width: 'inherit'}}/>
		</Box>
	);
}
