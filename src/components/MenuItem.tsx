import { Box, Button, Typography } from '@mui/material';
import React, { useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';

export function PortfolioMenuItem({ item }) {
  const [hrColor, setHrColor] = useState('grey')

	return (
		<Box width={'40%'} marginBottom={'1%'} display={'flex'} flexDirection={'column'}>
			<Button
				key={item.name}
				component={RouterLink}
				to={item.href}
        style={{ backgroundColor: 'transparent' }}
				onMouseEnter={() => setHrColor('white')}
				onMouseLeave={() => setHrColor('grey')}
			>
				<Typography
					variant='h5'
          fontWeight={'300'}
				>
					{item.name}
				</Typography>
			</Button>
			<hr color={hrColor} style={{marginTop: '-1%', width: 'inherit'}}/>
		</Box>
	);
}
