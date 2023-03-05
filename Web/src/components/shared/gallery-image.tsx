import {
	Box,
	ImageListItem,
	ImageListItemProps,
	styled,
	Typography,
} from '@mui/material';
import React, { useState } from 'react';
import { API_URL } from '../../constants';

interface SmoothImageListItemProp extends ImageListItemProps {
	isLoading: boolean;
}

export const SmoothImageListItem = styled(ImageListItem, {
	shouldForwardProp: (prop) => {
		return prop !== 'isLoading';
	},
})<SmoothImageListItemProp>(({ isLoading }) => ({
	transition: 'all 2s',
	...{
		opacity: isLoading ? 0 : 1,
	},
}));

export function GalleryImage({ image, backdropHandler }) {
	const [isLoading, setLoading] = useState(true);
	const [isHovered, setIsHowered] = useState(false);

	const addLabelOnImage = () => {
		setIsHowered(true);
	};

	return isHovered ? (
		<SmoothImageListItem
			key={image.linkAfter}
			isLoading={isLoading}
			onMouseEnter={() => setIsHowered(true)}
			onMouseLeave={() => setIsHowered(false)}
		>
			<img
				src={`${API_URL}/${image.linkAfter}`}
				onClick={() => backdropHandler(image)}
				onLoad={() => setLoading(false)}
			/>
			{/* <Box
				width={'100%'}
				height={'100%'}
				sx={{
					position: 'absolute',
					top: '50%',
					left: '50%',
					transform: 'translate(-50%, -50%)',
					backgroundColor: '#00000088',
				}}
			>
				<Box
					sx={{
						position: 'absolute',
						top: '50%',
						left: '50%',
						alignContent: 'center',
						transform: 'translate(-50%, -50%)',
					}}
				>
					<Typography color={(theme) => theme.palette.primary.main}>
						Watch before/after
					</Typography>
				</Box>
			</Box> */}
		</SmoothImageListItem>
	) : (
		<SmoothImageListItem
			key={image.linkAfter}
			isLoading={isLoading}
			onMouseOver={() => addLabelOnImage()}
			onMouseLeave={() => addLabelOnImage()}
		>
			<img
				src={`${API_URL}/${image.linkAfter}`}
				onClick={() => backdropHandler(image)}
				onLoad={() => setLoading(false)}
			/>
		</SmoothImageListItem>
	);
}
