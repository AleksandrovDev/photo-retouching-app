import {
  Box,
  IconButton,
  ImageList,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import React, { Suspense } from 'react';
import { Photo } from '../../business/photos/photo';
import { ImageComparisonSliderV2 } from '../portfolio-page/image-comparison-slider-v2';
import { GalleryImage } from './gallery-image';
import FullscreenIcon from '@mui/icons-material/Fullscreen';

interface GalleryProps {
  pictures: Photo[];
  onImageClick: (image: Photo) => void;
}

// TODO: Fix displaying gallery and image comparison in safari

export const Gallery = React.memo(
  ({ pictures, onImageClick }: GalleryProps) => {
    console.debug('Gallery rendering');
    // const matches = useMediaQuery('(min-width:800px)');
    const theme = useTheme();
    const lgLess = useMediaQuery(theme.breakpoints.down('lg'));
    const mdLess = useMediaQuery(theme.breakpoints.down('md'));
    // const smLess = useMediaQuery(theme.breakpoints.down('sm'));
    // TODO: Add loading by parts
    // Hide X buttons while there is no pictures

    // console.log(pictures.length)
    return (
      <>
        <ImageList
          variant='masonry'
          cols={mdLess ? 2 : lgLess ? 3 : 4}
          gap={8}
          sx={{ m: 0, overflow: 'hidden', padding: lgLess ? '0' : '2%' }}
        >
          {pictures.length
            ? pictures.map((image: Photo, index) => {
                return (
                  // <Suspense fallback={<div>asdasdas</div>}>
                    <GalleryImage
                    image={image}
                    key={image.id + index}
                    onIconClick={onImageClick}
                  />
                  // </Suspense>
                  
                );
              })
            : 'No available pictures'}
        </ImageList>
      </>
    );
  },
);
