import React from 'react';
import { Box, Stack, useMediaQuery, useTheme } from '@mui/material';
import HorizontalMenu from '../homepage/horizontal-menu';
import Gallery from '../shared/gallery';
import Logo from '../shared/logo';

import { API_URL, PAGES } from '../../constants';
import GalleryBackdrop from './gallery-backdrop';
import CollapsedMenu from '../shared/collapsed-menu';
import { CategoryAutocomplete } from '../autocomplete/categories-autocomplete';
import { Photo } from '../../business/photos/photo';
import { TopMenu } from '../shared/top-menu';

export function PortfolioPage() {
	console.log('Portfolio page rendering');
	const [loading, setLoading] = React.useState(true);
	const [backdrop, setBackdrop] = React.useState(false);
	const [category, setCategory] = React.useState(undefined);
	const [selectedPhoto, setSelectedPhoto] = React.useState(null);
	const [allPhotos, setAllPhotos] = React.useState(null);


	const theme = useTheme();
	const smallScreen = useMediaQuery(theme.breakpoints.down('sm'));

	React.useEffect(() => {
		fetch(`${API_URL}photos`)
			.then((data) => data.json())
			.then((allPhotos) => {
				setAllPhotos(allPhotos);
				setCategory(allPhotos[0].category);
				setLoading(false);
			});
	}, []);
	console.log(allPhotos, category);
	const categoryPhotos = loading
		? null
		: allPhotos.filter((photo) => photo.category?.id === category?.id);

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

	const AutocompleteOnchangeHandler = React.useCallback((_, value: any) => {
		setCategory(value);
	}, []);

	return (
		<>
			<TopMenu currentPage={'Portfolio'} />
			<GalleryBackdrop
				open={backdrop}
				clickedPhoto={selectedPhoto}
				categoryPhotos={loading ? '' : categoryPhotos}
				onClickHandler={GalleryBackdropClickHandler}
			/>
			<Stack
				sx={{
					alignItems: 'center',
				}}
			>
				<Box
					width={smallScreen ? '60%' : '30%'}
					margin={2}
				>
					<CategoryAutocomplete onChangeHandler={AutocompleteOnchangeHandler} />
				</Box>
				<Box width={'90%'}>
					<Gallery
						pictures={loading ? '' : categoryPhotos}
						backdropHandler={backdropHandler}
					/>
				</Box>
			</Stack>
		</>
	);
}
export { Photo };
