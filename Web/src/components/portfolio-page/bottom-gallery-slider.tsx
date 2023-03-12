import { Stack } from '@mui/material';
import React, { useEffect, useRef } from 'react';
import { API_URL } from '../../constants';

function BottomGallerySlider({ photos, onClickHandler, selectedPhoto }) {
  console.debug('Bottom gallery render');
  const ref = useRef(null);
	
	
	// TODO: replace it with event handler, this is adter user click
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
}

export default React.memo(BottomGallerySlider);
