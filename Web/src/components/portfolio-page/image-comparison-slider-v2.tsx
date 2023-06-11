import { ImgComparisonSlider } from '@img-comparison-slider/react';
import { Box } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { Photo } from '../../business/photos/photo';
import { API_URL } from '../../constants';

interface ImageComparisonSliderV2Props {
	photo: Photo;
	onImagesLoad: () => void;
	labels?: boolean;
	borderShineOnClick?: boolean;
	topLeftIcon?: boolean; // Add icon component here instead of boolean
	topLeftIconAction?: () => void;
	hidden: boolean,
}
// TODO: Refactor this
// TODO: Unblock already loaded sliders while others are loading
// TODO: Show loading animation while images are loading

export const ImageComparisonSliderV2 = ({
	photo,
	onImagesLoad,
	topLeftIcon,
	labels = false,
	borderShineOnClick = true,
	hidden,
}: ImageComparisonSliderV2Props) => {
	console.debug('Rendering ImageComparisonSliderV2');

	const [isLoadingBefore, setLoadingStateBefore] = useState(true);
	const [isLoadingAfter, setLoadingStateAfter] = useState(true);

	const labelStyles: React.CSSProperties = {
		background: '#fff',
		border: '1px solid #c0c0c0',
		borderRadius: '12px',
		color: '#2e3452',
		opacity: '0.7',
		padding: '12px',
		position: 'absolute',
		top: '50%',
		transform: 'translateY(-50%)',
		lineHeight: '100%',
	};

	const isLoaded = !isLoadingBefore && !isLoadingAfter;

	useEffect(() => {
		if (isLoaded) {
			onImagesLoad();
		}
	}, [isLoaded]);

	const figureStyle = isLoaded
		? {
				height: '100%',
				margin: 0,
				display: 'flex',
				opacity: 1,
				transition: 'opacity 4s',
		  }
		: { opacity: 0 };

	return (
		<Box
			// display={'flex'} // we can't use flex, divider performance reduced
			// display={'table-cell'}
			// position={'relative'}
			// to handle case when we have 4 columns and 6 photos it renders 3 columns
			marginTop={'-1px'}
			visibility={hidden ? 'hidden' : 'visible' }
		>
			<ImgComparisonSlider
				onClick={(e) => e.preventDefault()}
				// onMouseDown={(e) => e.stopPropagation()} // try set className here
				onMouseDown={(e) => e.preventDefault()} // This fixes issue in safari with selecetion on drag
				className={borderShineOnClick ? 'slider-example-split-line' : null} // TODO: Fix shining in safari, issue can be in overlapping
				// tabIndex={0}
				style={{
					// to handle case when we have 4 columns and 6 photos it renders 3 columns
					marginBottom: '-3%',
					// height: '10px'
				}}
			>
				<figure
					slot='first'
					style={figureStyle}
				>
					<img
						alt='before'
						onLoad={() => setLoadingStateBefore(false)}
						src={`${API_URL}/images/${photo.linkBefore}`}
						loading={'lazy'}
						style={{ objectFit: 'fill' }}
					/>
					{labels ? (
						<figcaption style={{ ...labelStyles, left: '12px' }}>
							Before
						</figcaption>
					) : null}
				</figure>
				<figure
					slot='second'
					style={figureStyle}
				>
					<img
						alt='after'
						height={'100%'}
						width={'100%'}
						loading={'lazy'}
						onLoad={() => setLoadingStateAfter(false)}
						src={`${API_URL}/images/${photo.linkAfter}`}
						style={{ objectFit: 'fill' }}
					/>
					{labels ? (
						<figcaption style={{ ...labelStyles, right: '12px' }}>
							After
						</figcaption>
					) : null}
				</figure>
			</ImgComparisonSlider>
		</Box>
	);
};
