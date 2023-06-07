import { Box } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { removeLoadingDiv } from './shared/remove-loading-div';

interface ViewPortContainerProps {
	children: any;
	backgroundColor?: string;
	backgroundImageUrl?: string;
	preloadedImageUrls?: string[];
	onMainImageLoaded?: (value: boolean) => void;
}

export function ViewPortContainer({
	children,
	backgroundColor,
	backgroundImageUrl,
	preloadedImageUrls,
	onMainImageLoaded,
}: ViewPortContainerProps) {
	console.debug('rendering Viewport');

	const [isMainImageLoaded, setIsMainImageLoaded] = useState(false);

	const updateWhenLoaded = () => {
		removeLoadingDiv(true);
		onMainImageLoaded(true);
		setIsMainImageLoaded(true);
	};

	const preloadMainImage = () => {
		console.log('Preloaded main image');
		const preloadedMainImage = new Image();
		preloadedMainImage.src = backgroundImageUrl;
		preloadedMainImage.onload = () => {
			const startedLoadingTime = new Date(localStorage.getItem('currentTime'));
			const currentTime = new Date();
			const secondsPassed =
				currentTime.getTime() - startedLoadingTime.getTime();

			console.log(secondsPassed);
			if (secondsPassed < 3000) {
				setTimeout(() => {
					updateWhenLoaded();
				}, 3000 - secondsPassed);
			} else {
				updateWhenLoaded();
			}
		};
	};

	const preloadConnectedImages = () => {
		console.log('Preloaded connected images');
		preloadedImageUrls &&
			preloadedImageUrls.map((image) => {
				const imageNew = new Image();
				imageNew.src = image;
			});
	};
	useEffect(() => {
		preloadConnectedImages();
	}, [backgroundImageUrl]);

	useEffect(() => {
		preloadMainImage();
	}, []);

	const imageDiv = (
		<Box
			style={{
				filter: 'brightness(50%)',
				width: '100%',
				backgroundSize: 'cover',
				backgroundPosition: 'top',
				backgroundImage: `url(${backgroundImageUrl})`,
				willChange: 'transform', // safari slows down transition due to poor performance with filters
				transition: '2.9s',
				backgroundColor: backgroundColor || 'primary.main',
			}}
		></Box>
	);

	return (
		<Box
			style={{
				flexWrap: 'wrap',
				display: 'flex',
				height: '100%',
				overflow: 'hidden',
				boxShadow: '0px 5px 20px #000000',
				backgroundColor: backgroundColor || 'primary.main',
			}}
		>
			{backgroundImageUrl ? imageDiv : ''}
			{children}
		</Box>
	);
}
