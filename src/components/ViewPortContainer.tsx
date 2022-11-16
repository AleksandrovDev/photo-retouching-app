import React from 'react';

interface ViewPortContainerProps {
	picture?: any;
	children: any;
	backGroundColor?: any;
}

export function ViewPortContainer({ picture, children, backGroundColor }: ViewPortContainerProps) {
	const pictureDiv = (
		<div
			className='ViewPortContainerPicture'
			style={{
				filter: 'brightness(50%)',
				width: '100%',
				backgroundImage: `url(${picture}`,
				backgroundSize: 'cover',
				backgroundPosition: 'top'
			}}
		>
		</div>
	);

	return (
		<div
			className='ViewPortContainer'
			style={{
				flexWrap: 'wrap',
				display: 'flex',
				height: '100vh',
				overflow: 'hidden',
				boxShadow: '0px 5px 20px #000000',
				backgroundColor: backGroundColor || 'white',
			}}
		>
			{picture ? pictureDiv : ''}
			{children}
		</div>
	);
}
