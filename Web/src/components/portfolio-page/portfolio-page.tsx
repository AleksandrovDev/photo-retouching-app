import React from 'react';
import { Box, Stack, useMediaQuery, useTheme } from '@mui/material';
import Gallery from '../shared/gallery';

import { API_URL } from '../../constants';
import GalleryBackdrop from './gallery-backdrop';
import { CategoryAutocomplete } from '../autocomplete/categories-autocomplete';
import { Photo } from '../../business/photos/photo';
import { TopSection } from '../shared/top-section';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import con from '../../utils/console';

// TODO: Make this component simplier
export function PortfolioPage() {
  // console.debug(con);
  con.log('Portfolio page rendering');

  const { isLoading, error, data } = useQuery({
    queryKey: ['photos'],
    queryFn: () =>
      axios.get(`${API_URL}/photos`).then((res) => {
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
    data?.length ? data[0].category : null,
  );
  const [selectedPhoto, setSelectedPhoto] = React.useState(null);

  const theme = useTheme();
  const smallScreen = useMediaQuery(theme.breakpoints.down('sm'));

  // TODO: Add endpoint get photos by category
  const categoryPhotos = React.useMemo(() => {
    console.debug('Calculate category photots');
    return data
      ? data.filter((photo) => {
          return photo.category?.id === category?.id;
        })
      : [];
  }, [category, data]);

  const backdropHandler = React.useCallback((photo: Photo) => {
    setSelectedPhoto(photo);
    setBackdrop((backdrop) => !backdrop);
  }, []);

  const GalleryBackdropClickHandler = React.useCallback(() => {
    setBackdrop(false);
    setSelectedPhoto(null);
  }, []);

  const AutocompleteOnchangeHandler = React.useCallback((_, value: any) => {
    setCategory(value);
  }, []);

  return (
    <>
      <TopSection currentPage={'Portfolio'} />
      <GalleryBackdrop
        open={backdrop}
        clickedPhoto={selectedPhoto}
        categoryPhotos={categoryPhotos}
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
            pictures={categoryPhotos}
            backdropHandler={backdropHandler}
          />
        </Box>
      </Stack>
    </>
  );
}
