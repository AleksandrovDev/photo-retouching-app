import React from 'react';
import { Box, Stack } from '@mui/material';
import HorizontalMenu from '../homepage/horizontal-menu';
import Gallery from '../shared/gallery';
import Logo from '../shared/logo';

import { pages } from '../../constants';
import GalleryBackdrop from './gallery-backdrop';
import CollapsedMenu from '../shared/collapsed-menu';
import { CategoryAutocomplete } from '../autocomplete/categories-autocomplete';
import { Photo } from '../../business/photos/photo';

export function PortfolioPage() {
	console.log('Portfolio page rendering');
	const [loading, setLoading] = React.useState(true);
	const [backdrop, setBackdrop] = React.useState(false);
	const [category, setCategory] = React.useState(undefined);
	const [selectedPhoto, setSelectedPhoto] = React.useState(null);
	const [allPhotos, setAllPhotos] = React.useState(null);

	React.useEffect(() => {
		fetch('http://localhost:9000/photos')
			.then((data) => data.json())
			.then((allPhotos) => {
				setAllPhotos(allPhotos);
				setCategory(allPhotos[0].category); 
				setLoading(false);
			});
	}, []);
	console.log(allPhotos, category)
	const categoryPhotos = loading ? null : allPhotos.filter((photo) => photo.category?.id === category?.id);
	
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
				categoryPhotos={loading ? '' : categoryPhotos}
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
					<CategoryAutocomplete onChangeHandler={AutocompleteOnchangeHandler}/>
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

