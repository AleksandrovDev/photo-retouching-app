import React from 'react';
import { ImgComparisonSlider } from '@img-comparison-slider/react';
import before from '../../DSC_6466.jpg';
import after from '../../alexandrovakate-портрет.jpg';

export function ImageSlider() {
	return (
		<ImgComparisonSlider
			height={'auto'}
			style={{ position: 'relative', display: 'flex', justifyContent: 'space-evenly' }}
		>
			<img
				alt='before'
				slot='first'
				width={'100%'}
				height={'100%'}
				style={{ objectFit: 'fill' }}
				src={before}
			/>
			<img
				alt='after'
				slot='second'
				width={'100%'}
				height={'100%'}
				style={{ objectFit: 'fill' }}
				src={after}
			/>
		</ImgComparisonSlider>
	);
}
