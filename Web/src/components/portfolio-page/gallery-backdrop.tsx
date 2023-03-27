import { Backdrop, BackdropProps, Box } from '@mui/material';
import React from 'react';
import { Photo } from '../../business/photos/photo';
import { BottomGallerySlider } from './bottom-gallery-slider';
import { ImageComparisonSlider } from './image-comparison-slider';

export interface GalleryBackdropProps extends BackdropProps {
  clickedPhoto: Photo;
  categoryPhotos: Photo[];
  onClickAwayHandler: () => void;
  onImageClick: (image) => void;
}

export const GalleryBackdrop = React.memo(function GalleryBackdrop({
  open,
  onClickAwayHandler,
  onImageClick,
  clickedPhoto,
  categoryPhotos,
}: GalleryBackdropProps) {
  console.debug('renderbackdrop');

  // TODO: Add X for close back drop.
  // TODO: Make click on the left or right to move divider
 
  return (
    <Backdrop
      open={open}
      transitionDuration={{ appear: 2000, enter: 200, exit: 200 }}
      onClick={onClickAwayHandler}
      sx={{
        zIndex: (theme) => theme.zIndex.drawer + 2,
        backgroundColor: '#000000cc',
      }}
    >
      {clickedPhoto ? (
        <Box
          height={'100%'}
          width={'100%'}
          display={'flex'}
          flexDirection={'column'}
          justifyContent={'space-between'}
        >
          <Box height={'1%'}></Box>
          <ImageComparisonSlider photo={clickedPhoto} />
          <Box
            height={'10%'}
            display='flex'
            sx={{
              backgroundColor: '#000000ff',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Box
              height={'100%'}
              width='70%'
              display={'flex'}
              alignItems='center'
              justifyContent={'center'}
            >
              <BottomGallerySlider
                onClickHandler={onImageClick}
                photos={categoryPhotos}
                selectedPhoto={clickedPhoto}
              />
            </Box>
          </Box>
        </Box>
      ) : (
        ''
      )}
    </Backdrop>
  );
});
