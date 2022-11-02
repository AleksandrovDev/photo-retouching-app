import React, { useEffect, useState } from 'react';
import { ImgComparisonSlider } from '@img-comparison-slider/react';
import { display } from '@mui/system';
import { Backdrop, CircularProgress } from '@mui/material';

const sxStyles = {
	'& .divider': {
   width: '3px'
  }
}

export function ImageComparisonSlider({ photo }) {
	const [isLoadingBefore, setLoadingStateBefore] = useState(false);
	const [isLoadingAfter, setLoadingStateAfter] = useState(false);

	useEffect(() => {
		setLoadingStateBefore(true);
		setLoadingStateAfter(true);
	}, [photo]);
	// make photos load one by one 
	// load all photos in advance

	return (
		<div style={{ height: '100%', width: '100%', display: 'flex', justifyContent: 'center', position: 'relative' }}>
			<div style={{ height: '100%', position: 'absolute' }}>
			<CircularProgress sx={isLoadingBefore || isLoadingAfter ? {} : {display: 'none'}}></CircularProgress>
				<ImgComparisonSlider className='slider-example-split-line' 
				style={isLoadingBefore || isLoadingAfter ? {display: 'none'} :
					{ display: 'flex', height: '100%' }}>
					
					<img
						alt='before'
						slot='first'
						height={'100%'}
						onLoad={() => setLoadingStateBefore(false)}
						src={photo.before}
						loading={'lazy'}
						style={(isLoadingBefore || isLoadingAfter) ? { display: 'none' } : {}}
					/>
					<div
						slot='second'
						style={
							(isLoadingBefore || isLoadingAfter)
								? {}
								: { display: 'none' }
						}
					>
						<CircularProgress></CircularProgress>
					</div>
					<img
						alt='after'
						slot='second'
						height={'100%'}
						loading={'lazy'}
						onLoad={() => setLoadingStateAfter(false)}
						src={photo.after}
						style={(isLoadingBefore || isLoadingAfter) ? { display: 'none' } : {}}
					/>
				</ImgComparisonSlider>
			</div>
		</div>
	);
}
