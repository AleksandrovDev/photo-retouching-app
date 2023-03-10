import React from 'react';
import { Box, Stack, useMediaQuery, useTheme } from '@mui/material';
import Gallery from '../shared/Gallery';

import { API_URL } from '../../constants';
import GalleryBackdrop from './gallery-backdrop';
import { CategoryAutocomplete } from '../autocomplete/categories-autocomplete';
import { Photo } from '../../business/photos/photo';
import { TopSection } from '../shared/top-section';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

export function PortfolioPage() {
  console.log('Portfolio page rendering');

  const { isLoading, error, data } = useQuery({
    queryKey: ['photos'],
    queryFn: async () =>
      axios.get(`${API_URL}/photos`).then((res) => {
        const allPhotos = res.data;
        if (allPhotos.length) {
          setCategory(allPhotos[0].category);
        }
        return allPhotos;
      }),
    staleTime: 10000,
  });

  const [backdrop, setBackdrop] = React.useState(false);
  const [category, setCategory] = React.useState(
    data?.length ? data[0].category : null,
  );
  // TODO: Set category in category autocomplete
  const [selectedPhoto, setSelectedPhoto] = React.useState(null);

  console.log(data);

  const theme = useTheme();
  const smallScreen = useMediaQuery(theme.breakpoints.down('sm'));

  const categoryPhotos = React.useMemo(() => {
    console.log('Calculate category photots');
    return isLoading
      ? null
      : data.filter((photo) => {
          return photo.category?.id === category?.id;
        });
  }, [category]);

  console.log(categoryPhotos);
  // remove backdrop render on category changing

  const backdropHandler = React.useCallback(
    (photo: Photo) => {
      setSelectedPhoto(photo);
      setBackdrop(!backdrop);
    },
    [backdrop],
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
      <TopSection currentPage={'Portfolio'} />
      <GalleryBackdrop
        open={backdrop}
        clickedPhoto={selectedPhoto}
        categoryPhotos={isLoading ? '' : categoryPhotos}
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
          <CategoryAutocomplete
            onChangeHandler={AutocompleteOnchangeHandler}
            initialValue={category}
          />
        </Box>
        <Box width={'90%'}>
          <Gallery
            pictures={isLoading ? '' : categoryPhotos}
            backdropHandler={backdropHandler}
          />
        </Box>
      </Stack>
    </>
  );
}
