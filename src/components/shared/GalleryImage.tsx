import { ImageListItem, ImageListItemProps, styled } from '@mui/material';
import React, { useState } from 'react';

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

	return (
		<SmoothImageListItem
			key={image.after}
			isLoading={isLoading}
		>
			<img
				src={image.after}
				onClick={() => backdropHandler(image)}
				onLoad={() => setLoading(false)}
			/>
		</SmoothImageListItem>
	);
}
