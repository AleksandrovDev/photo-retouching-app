import React from 'react';
import { ThemeProvider } from '@emotion/react';
import { Grid, Box } from '@mui/material';
import HorizontalMenu from '../components/homepage/HorizontalMenu';
import Gallery from '../components/shared/Gallery';
import Logo from '../components/shared/Logo';
import theme from '../theme/theme';
import { Photo } from '../photos/zippedPhotos/parsedPhotos';
import { categories, pages } from '../components/constants';
import GalleryBackdrop from '../components/portfolio-page/GalleryBackdrop';
import Autocomplete from '../components/shared/Autocomplete';

export function PortfolioPage() {
	console.log('Portfolio page rendering');
	const [backdrop, setBackdrop] = React.useState(false);
	const [category, setCategory] = React.useState('All photos');
	const [selectedPhoto, setSelectedPhoto] = React.useState(null);

	const categoryNames = React.useMemo(() => categories.map((category) => category.name), [categories]);
	const categoryPhotos = React.useMemo(() => categories.find((c) => c.name === category), [category]);
	// remove backdrop render on category changing
	
	const backdropHandler = React.useCallback((photo: Photo) => {
		setSelectedPhoto(photo);
		setBackdrop(!backdrop);
	}, []);

	const GalleryBackdropClickHandler = () => {
		setBackdrop(false);
		setSelectedPhoto(null);
	};

	const AutocompleteOnchangeHandler = React.useCallback(
		(_, value: string) => setCategory(value),
		[category, categoryNames]
	);

	return (
		<ThemeProvider theme={theme}>
			<Grid
				container
				sx={{
					height: '8vh',
					backgroundColor: '#fafafa',
					borderBottom: '1px solid #aaaaaa',
				}}
			>
				<Grid
					md={4}
					xs={12}
				>
					<Box
						display={'flex'}
						justifyContent={'center'}
						height={'100%'}
					>
						<Logo />
					</Box>
				</Grid>
				<Grid
					md={8}
					xs={12}
					sx={{ textAlign: 'center' }}
				>
					<HorizontalMenu
						pages={pages}
						justifyContent={'flex-start'}
						buttonColor={'secondary'}
						currentPage={'Portfolio'}
					/>
				</Grid>
			</Grid>
			<GalleryBackdrop
				open={backdrop}
				clickedPhoto={selectedPhoto}
				categoryPhotos={categoryPhotos.photos}
				onClickHandler={GalleryBackdropClickHandler}
			/>
			<Grid
				sx={{
					marginTop: '1%',
					width: '100%',
					alignItems: 'center',
					display: 'flex',
					justifyContent: 'center',
					flexDirection: 'column',
				}}
			>
				<Autocomplete
					categoryNames={categoryNames}
					selectedCategory={category}
					onChangeHandler={AutocompleteOnchangeHandler}
				/>
				<Gallery
					pictures={categoryPhotos.photos}
					backdropHandler={backdropHandler}
				/>
			</Grid>
		</ThemeProvider>
	);
}
