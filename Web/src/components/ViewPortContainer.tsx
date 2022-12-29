import { Box } from '@mui/material';
import React from 'react';

interface ViewPortContainerProps {
	picture?: any;
	children: any;
	backGroundColor?: any;
}

export function ViewPortContainer({ picture, children, backGroundColor }: ViewPortContainerProps) {
	const pictureDiv = (
		<Box
			className='ViewPortContainerPicture'
			style={{
				filter: 'brightness(50%)',
				width: '100%',
				backgroundImage: `url(${picture}`,
				backgroundSize: 'cover',
				backgroundPosition: 'top'
			}}
		>
		</Box>
	);

	return (
		<Box
			style={{
				flexWrap: 'wrap',
				display: 'flex',
				height: '100vh',
				overflow: 'hidden',
				boxShadow: '0px 5px 20px #000000',
				backgroundColor: backGroundColor || 'primary.main',
			}}
		>
			{picture ? pictureDiv : ''}
			{children}
		</Box>
	);
}
