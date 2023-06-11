import React, { SyntheticEvent, useEffect } from 'react';
import { Box, Stack, useMediaQuery, useTheme } from '@mui/material';
import { Gallery } from '../shared/gallery';

import { API_URL } from '../../constants';
import { GalleryBackdrop } from './gallery-backdrop';
import { CategoryAutocomplete } from '../autocomplete/categories-autocomplete';
import { Photo } from '../../business/photos/photo';
import { TopSection } from '../shared/top-section';
import { useQuery } from '@tanstack/react-query';
import con from '../../utils/console';
import { Category } from '../../business/categories/category';
import { $api } from '../../api/axios';

// TODO: Create HOC for api calls
// TODO: Practice render props
// TODO: Make this component simplier
// TODO: Maybe we need to replace autocomplete with drop down since we don't have many options
// and to disable input on click on mobile
//TODO: Show loading spinner until forst 6 photos not loaded
// TODO: Add backdrop loading it redirecting from another page attention to conflict with current loading screen if make page refresh

export function PortfolioPage() {
	con.log('Portfolio page rendering');

	// TODO: Add loading animation for whole loadings

	const { isLoading, error, data, isFetching } = useQuery({
		queryKey: ['photos'],
		queryFn: () =>
			$api.get(`${API_URL}/photos?`).then((res) => {
				console.debug('Fetched photos', res.data.length);
				const allPhotos = res.data;
				return allPhotos;
			}),
		staleTime: 10 * (60 * 1000), // 10 mins
		cacheTime: 15 * (60 * 1000), // 15 mins
	});

	const [backdrop, setBackdrop] = React.useState(false);

	const [categoryPhotos, setCategoryPhotos] = React.useState([]);

	const [category, setCategory] = React.useState(null);
	const [selectedPhoto, setSelectedPhoto] = React.useState(null);

	const theme = useTheme();
	const smallScreen = useMediaQuery(theme.breakpoints.down('sm'));

	useEffect(() => {
		console.debug('Calculate category photos', category, data);
		if (!category && data?.length) {
			setCategoryPhotos(data);
		} else {
			const t = data
				? data.filter((photo) => {
						return photo.category?.id === category?.id;
				  })
				: [];
			setCategoryPhotos(t);
		}
	}, [category, data]);

	// TODO: Add endpoint to get photos by category

	const imageClickHandler = React.useCallback((photo: Photo) => {
		setSelectedPhoto(photo);
		setBackdrop(true);
	}, []);

	const clickAwayBackdropHandler = React.useCallback(() => {
		setBackdrop(false);
	}, []);

	// function isSyntheticEvent(object: unknown): object is SyntheticEvent {
	//   return Object.prototype.hasOwnProperty.call(object, 'nativeEvent')
	// }

	const onChangeCategoryHandler = React.useCallback(
		(_: SyntheticEvent, value: Category) => {
			setCategory(value);
		},
		[]
	);

	return (
		<>
			<Box minHeight={'100vh'}>
				<TopSection currentPage={'Portfolio'} />
				<GalleryBackdrop
					open={backdrop}
					clickedPhoto={selectedPhoto}
					categoryPhotos={categoryPhotos}
					onClickAwayHandler={clickAwayBackdropHandler}
					onImageClick={imageClickHandler}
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
						<CategoryAutocomplete
							onChangeHandler={onChangeCategoryHandler}
							initialValue={category}
						/>
					</Box>
					<Box width={'90%'}>
						<Gallery
							images={categoryPhotos}
							onImageClick={imageClickHandler}
						/>
					</Box>
				</Stack>
			</Box>
		</>
	);
}
