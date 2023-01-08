import React from 'react';
import { Box, Stack } from '@mui/material';
import HorizontalMenu from '../components/homepage/HorizontalMenu';
import Gallery from '../components/shared/Gallery';
import Logo from '../components/shared/Logo';

import { pages } from '../components/constants';
import GalleryBackdrop from '../components/portfolio-page/GalleryBackdrop';
import Autocomplete from '../components/shared/Autocomplete';
import CollapsedMenu from '../components/shared/CollapsedMenu';

export interface Photo {
	linkBefore: string;
	linkAfter: string;
}

export function PortfolioPage() {
	console.log('Portfolio page rendering');
	const [loading, setLoading] = React.useState(true);
	const [backdrop, setBackdrop] = React.useState(false);
	const [category, setCategory] = React.useState(null);
	const [selectedPhoto, setSelectedPhoto] = React.useState(null);
	const [allPhotos, setAllPhotos] = React.useState(null);

	React.useEffect(() => {
		fetch('http://localhost:9000/photos')
			.then((data) => data.json())
			.then((allPhotos) => {
				setAllPhotos(allPhotos);
				setCategory(allPhotos[0].categoryId);
				setLoading(false);
			});
	}, []);

	const categoryNames = loading ? '' : allPhotos.map((category) => category.categoryId);
	const categoryPhotos = loading ? null : allPhotos.find((c) => c.categoryId === category);
	console.log(categoryNames, categoryPhotos);
	// remove backdrop render on category changing

	const backdropHandler = React.useCallback(
		(photo: Photo) => {
			setSelectedPhoto(photo);
			setBackdrop(!backdrop);
		},
		[backdrop]
	);

	const GalleryBackdropClickHandler = () => {
		setBackdrop(false);
		setSelectedPhoto(null);
	};

	const AutocompleteOnchangeHandler = React.useCallback((_, value: string) => {
		setCategory(value);
	}, []);

	return (
		<>
			<Stack
				direction={'row'}
				justifyContent={'space-between'}
				position='sticky'
				top='0'
				zIndex={'2'}
				sx={{
					backgroundColor: '#fafafa',
					borderBottom: '1px solid #aaaaaa',
				}}
			>
				<Box
					display={'flex'}
					justifyContent={'center'}
				>
					<Logo />
				</Box>
				<Box>
					<CollapsedMenu />
					<HorizontalMenu
						pages={pages}
						justifyContent={'flex-start'}
						buttonColor={'secondary'}
						currentPage={'Portfolio'}
					/>
				</Box>
			</Stack>
			<GalleryBackdrop
				open={backdrop}
				clickedPhoto={selectedPhoto}
				categoryPhotos={loading ? '' : [categoryPhotos]}
				onClickHandler={GalleryBackdropClickHandler}
			/>
			<Stack
				sx={{
					alignItems: 'center',
				}}
			>
				<Box
					width={'30%'}
					margin={2}
				>
					{loading ? (
						'Loading...'
					) : (
						<Autocomplete
							options={categoryNames}
							selectedOption={category}
							onChangeHandler={AutocompleteOnchangeHandler}
						/>
					)}
				</Box>
				<Box width={'90%'}>
					<Gallery
						pictures={loading ? '' : [categoryPhotos]}
						backdropHandler={backdropHandler}
					/>
				</Box>
			</Stack>
		</>
	);
}
