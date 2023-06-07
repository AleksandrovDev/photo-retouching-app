import { Box, CircularProgress, IconButton, Skeleton } from '@mui/material';
import React, { useCallback, useState } from 'react';
import { Photo } from '../../business/photos/photo';
import FullscreenIcon from '@mui/icons-material/Fullscreen';
import { ImageComparisonSliderV2 } from '../portfolio-page/image-comparison-slider-v2';
import svgLoading from '../../media/loading.svg';

// TODO: Think about image size and quality optimization
// TODO: Implement likes
// TODO: Add loading animation
// TODO: Think about progressive loading for images
// https://blog.logrocket.com/progressive-image-loading-react-tutorial/

interface GalleryImageProps {
	image: Photo;
	onIconClick: (image: Photo) => void;
}

export function GalleryImage({ image, onIconClick }: GalleryImageProps) {
	const [isLoading, setLoading] = useState(true);

	const loadImage = useCallback(() => {
		setLoading(false);
	}, []);

	return (
		<Box
			position={'relative'}
			padding={isLoading ? '50px 30px' : '0'}
		>
			<Box
				zIndex={(theme) => theme.zIndex.drawer + 1}
				position={'absolute'}
				marginRight={'2%'}
				marginTop={'2%'}
				right={'0'}
				bgcolor='#00000011'
				borderRadius={'50%'}
				sx={{
					backdropFilter: 'blur(3px)',
				}}
			>
				{isLoading ? null : (
					<IconButton onClick={() => onIconClick(image)}>
						<FullscreenIcon
							fontSize='large'
							color='primary'
						></FullscreenIcon>
					</IconButton>
				)}
			</Box>
			<ImageComparisonSliderV2
				hidden={isLoading}
				key={image.linkAfter + image.linkBefore}
				photo={image}
				onImagesLoad={loadImage}
			/>
			<Box
				display={isLoading ? 'flex' : 'none'}
				position={'absolute'}
				justifyContent={'center'}
				alignItems={'center'}
				width={'100px'}
				margin={'30px'}
				height={'300px'}
				left='50%'
				style={{
					transform: 'translateX(-50%)',
				}}
			>
				<img
					className='loadingSvg'
					src={svgLoading}
					height={'30px'}
					width={'30px'}
				></img>
			</Box>
		</Box>
	);
}
