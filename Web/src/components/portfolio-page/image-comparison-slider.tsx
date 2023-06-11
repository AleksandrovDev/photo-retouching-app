import React, { useEffect, useRef, useState } from 'react';
import { ImgComparisonSlider } from '@img-comparison-slider/react';
import {
	Box,
	CircularProgress,
	Typography,
	useMediaQuery,
} from '@mui/material';
import { API_URL } from '../../constants';
import theme from '../../themes/theme';

// TODO: Refactor this mess
// TODO: Think about image thumbnail generation and auto resizing
// Make wrapper for photo which return iv with this foto with implemented comparison slider

export function ImageComparisonSlider({ photo }) {
	console.debug('ImageComparisonSLider rendering');
	const [isLoadingBefore, setLoadingStateBefore] = useState(true);
	const [isLoadingAfter, setLoadingStateAfter] = useState(true);

	const imageRef = useRef(null);

	const [isHorizontal, setIsHorizontal] = useState(false);

	const lessSM = useMediaQuery(theme.breakpoints.down('sm'));
	const lessXS = useMediaQuery(theme.breakpoints.down('xs'));
	const lessMD = useMediaQuery(theme.breakpoints.down('md'));
	const lessLG = useMediaQuery(theme.breakpoints.down('lg'));

	const labelStyles: React.CSSProperties = {
		background: '#fff',
		border: '1px solid #c0c0c0',
		borderRadius: '12px',
		color: '#2e3452',
		opacity: '0.7',
		padding: lessSM ? '2px' : '12px',
		position: 'absolute',
		top: '50%',
		transform: 'translateY(-50%)',
		lineHeight: '100%',
	};

	const isLoaded = !isLoadingBefore && !isLoadingAfter;

	useEffect(() => {
		if (isLoaded) {
			const isHorizontalImage =
				imageRef.current?.naturalHeight < imageRef.current?.naturalWidth; // add state
			setIsHorizontal(isHorizontalImage);
		}
	}, [isLoaded]);

	const getImageHeight = () => {
		if (isHorizontal) {
			switch (true) {
				case lessXS:
					return '28%';
				case lessSM:
					return '40%';
				case lessMD:
					return '50%';
				case lessLG:
					return '60%';
			}
		}

		return '70%';
	};

	return (
		<Box
			style={{
				height: getImageHeight(),
				width: '100%',
				display: 'flex',
				justifyContent: 'center',
				position: 'relative',
			}}
		>
			<Box style={{ height: '100%', position: 'absolute' }}>
				<Box
					display={'flex'}
					height={'80%'}
					alignItems={'center'}
					sx={
						isLoaded
							? { display: 'none', transition: 'opacity 2s', opacity: 0 }
							: { display: 'flex', justifyContent: 'center', opacity: 1 }
					}
				>
					<CircularProgress
						sx={
							isLoaded
								? { display: 'none', transition: 'opacity 2s', opacity: 0 }
								: { display: 'flex', justifyContent: 'center', opacity: 1 }
						}
					></CircularProgress>
				</Box>
				<ImgComparisonSlider
					onMouseDown={(e) => e.preventDefault()}
					onClick={(e) => {
						e.stopPropagation();
					}}
					className={'slider-example-split-line'}
					style={
						isLoaded
							? {
									display: 'flex',
									opacity: 1,
									height: '100%',
									transition: 'opacity 1s',
									width: 'fit-content',
									// position: 'relative',
							  }
							: { opacity: 0 }
					}
				>
					<figure
						slot='first'
						className='before'
						style={
							isLoaded
								? {
										height: '100%',
										margin: 0,
										display: 'flex',
										opacity: 1,
										transition: 'opacity 4s',
										// position: 'relative',
								  }
								: { opacity: 0 }
						}
					>
						<img
							ref={imageRef}
							alt='before'
							height={'100%'}
							width={'100%'}
							onLoad={() => setLoadingStateBefore(false)}
							src={`${API_URL}/images/${photo.linkBefore}`}
							loading={'lazy'}
							style={{ objectFit: 'contain' }}
						/>
						<figcaption style={{ ...labelStyles, left: '12px' }}>
							Before
						</figcaption>
					</figure>
					<figure
						slot='second'
						className='after'
						style={
							isLoaded
								? {
										height: '100%',
										margin: 0,
										display: 'flex',
										opacity: 1,
										transition: 'opacity 4s',
										justifyContent: 'center',
										position: 'relative',
										width: 'fit-content',
								  }
								: { opacity: 0 }
						}
					>
						<img
							alt='after'
							height={'100%'}
							// width={'100%'}
							loading={'lazy'}
							onLoad={() => setLoadingStateAfter(false)}
							src={`${API_URL}/images/${photo.linkAfter}`}
							style={{ objectFit: 'contain' }}
						/>
						<figcaption style={{ ...labelStyles, right: '12px' }}>
							After
						</figcaption>
					</figure>
				</ImgComparisonSlider>
				<Typography
					variant='body1'
					sx={{ textAlign: 'center', color: 'primary.main', marginTop: '1%' }}
				>
					{photo.photographer ? `Photographer: ${photo.photographer}` : ''}
					<br></br>
					{photo.model ? `Model: ${photo.model}` : ''}{''}
					<br></br>
					{photo.description}
				</Typography>
			</Box>
		</Box>
	);
}
