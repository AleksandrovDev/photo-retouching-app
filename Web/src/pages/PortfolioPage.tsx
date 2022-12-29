import React from 'react';
import { Box, Stack } from '@mui/material';
import HorizontalMenu from '../components/homepage/HorizontalMenu';
import Gallery from '../components/shared/Gallery';
import Logo from '../components/shared/Logo';

import { Photo } from '../photos/zippedPhotos/parsedPhotos';
import { categories, pages } from '../components/constants';
import GalleryBackdrop from '../components/portfolio-page/GalleryBackdrop';
import Autocomplete from '../components/shared/Autocomplete';
import CollapsedMenu from '../components/shared/CollapsedMenu';

export function PortfolioPage() {
	console.log('Portfolio page rendering');
	const [loading, setLoading] = React.useState(true);

	const [backdrop, setBackdrop] = React.useState(false);

	const [category, setCategory] = React.useState('Category 1');
	const [selectedPhoto, setSelectedPhoto] = React.useState(null);

	const [apiCategories, setApiCategories] = React.useState(null);

	React.useEffect(() => {
		fetch('http://localhost:9000/categories')
			.then((data) => data.json())
			.then((categories) => {
				setApiCategories(categories);
				setLoading(false);
			});
	}, []);

	const categoryNames = loading ? '' : apiCategories.map((category) => category.name);
	const categoryPhotos = loading ? '' : apiCategories.find((c) => c.name === category);
	// remove backdrop render on category changing
	// fix warnings

	const backdropHandler = React.useCallback((photo: Photo) => {
		setSelectedPhoto(photo);
		setBackdrop(!backdrop);
	}, []);

	const GalleryBackdropClickHandler = () => {
		setBackdrop(false);
		setSelectedPhoto(null);
	};

	const AutocompleteOnchangeHandler = React.useCallback(
		(_, value: string) => {
			setCategory(value);
		},
		[category]
	);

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
				categoryPhotos={loading ? '' : categoryPhotos.photos}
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
					<Autocomplete
						options={loading ? '' : categoryNames}
						selectedOption={category}
						onChangeHandler={AutocompleteOnchangeHandler}
					/>
				</Box>
				<Box width={'90%'}>
					<Gallery
						pictures={loading ? '' : categoryPhotos.photos}
						backdropHandler={backdropHandler}
					/>
				</Box>
			</Stack>
		</>
	);
}
