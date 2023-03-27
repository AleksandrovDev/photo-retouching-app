import { Stack } from '@mui/material';
import React, { useEffect, useRef } from 'react';
import { Photo } from '../../business/photos/photo';
import { API_URL } from '../../constants';

interface BottomGallerySliderProps {
  photos: Photo[];
  onClickHandler: (photo: Photo) => void;
  selectedPhoto: Photo;
}

export const BottomGallerySlider = React.memo(function ({
  photos,
  onClickHandler,
  selectedPhoto,
}: BottomGallerySliderProps) {
  console.debug('Bottom gallery render');
  const ref = useRef(null);

  // TODO: replace it with event handler, this is after user click
  useEffect(() => {
    ref.current?.scrollIntoView({ behavior: 'smooth', inline: 'center' });
  }, [selectedPhoto]);

  return (
    <Stack
      height={'80%'}
      direction='row'
      maxWidth={'100%'}
      spacing={1}
      style={{
        justifyContent: 'flex-start',
        overflowX: 'hidden',
        overflowY: 'inherit',
      }}
    >
      {photos.map((photo) => {
        const isSelected = selectedPhoto.id === photo.id;

        return (
          <img
            key={photo.id}
            alt={photo.name}
            ref={isSelected ? ref : null}
            onClick={(e) => {
              e.stopPropagation();
              onClickHandler(photo);
              ref.current?.scrollIntoView({
                behavior: 'smooth',
                inline: 'center',
              });
            }}
            src={`${API_URL}/${photo.linkAfter}`}
            style={{
              objectFit: 'contain',
              border: isSelected ? '1px solid white' : 'none',
            }}
            height={'95%'}
          ></img>
        );
      })}
    </Stack>
  );
});
