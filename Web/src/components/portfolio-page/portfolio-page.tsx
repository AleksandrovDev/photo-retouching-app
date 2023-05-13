import React, { SyntheticEvent } from 'react';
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
export function PortfolioPage() {
  // console.debug(con);
  con.log('Portfolio page rendering');

  // TODO: Add loading animation for whole loadings

  // TODO:  Replace axios with axios client

  const { isLoading, error, data } = useQuery({
    queryKey: ['photos'],
    queryFn: () =>
      $api.get(`${API_URL}/photos`).then((res) => {
        console.debug('Fetched photos');
        const allPhotos = res.data;
        if (allPhotos.length) {
          setCategory(allPhotos[0].category);
        }
        return allPhotos;
      }),
    staleTime: Infinity,
  });

  const [backdrop, setBackdrop] = React.useState(false);
  const [category, setCategory] = React.useState(
    data?.length ? data[data.length - 1].category : null,
  );
  const [selectedPhoto, setSelectedPhoto] = React.useState(null);

  const theme = useTheme();
  const smallScreen = useMediaQuery(theme.breakpoints.down('sm'));

  // TODO: Add endpoint get photos by category
  const categoryPhotos = React.useMemo(() => {
    console.debug('Calculate category photos');
    return data
      ? data.filter((photo) => {
          return photo.category?.id === category?.id;
        })
      : [];
  }, [category, data]);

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
    [],
  );

  return (
    <>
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
            pictures={categoryPhotos}
            onImageClick={imageClickHandler}
          />
        </Box>
      </Stack>
    </>
  );
}
