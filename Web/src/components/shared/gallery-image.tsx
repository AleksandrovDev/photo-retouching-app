import {
  Box,
  IconButton,
  ImageListItem,
  ImageListItemBar,
  ImageListItemProps,
  styled,
  Typography,
} from '@mui/material';
import React, { Suspense, useState, useTransition } from 'react';
import { API_URL } from '../../constants';
// import './grow.css';
import VisibilityIcon from '@mui/icons-material/Visibility';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import { Photo } from '../../business/photos/photo';
import FullscreenIcon from '@mui/icons-material/Fullscreen';
import { ImageComparisonSliderV2 } from '../portfolio-page/image-comparison-slider-v2';

// interface SmoothImageListItemProp extends ImageListItemProps {
//   isLoading: boolean;
// }

// export const SmoothImageListItem = styled(ImageListItem, {
//   shouldForwardProp: (prop) => {
//     return prop !== 'isLoading';
//   },
// })<SmoothImageListItemProp>(({ isLoading }) => ({
//   transition: 'all 2s',
//   ...{
//     opacity: isLoading ? 0 : 1,
//   },
// }));
// TODO: Think about image size and quality optimization
// TODO: Implement likes
// TODO: Add loading animation

interface GalleryImageProps {
  image: Photo;
  onIconClick: (image: Photo) => void;
}

export function GalleryImage({ image, onIconClick }: GalleryImageProps) {
  // const [isPending, startTransition] = useTransition();
  const [isLoading, setLoading] = useState(true);
  
  function loadImage() {
    setLoading(false)
  }

  return (
    <Box
      position={'relative'}
      // padding={'1%'}
    >
      <Box
        zIndex={(theme) => theme.zIndex.drawer + 1}
        position={'absolute'}
        marginRight={'2%'}
        marginTop={'2%'}
        right={'0'}
        bgcolor='#00000011'
        borderRadius={'50%'}
        sx={{
          backdropFilter: 'blur(3px)',
        }}
      >
        {isLoading ? null : (
          <IconButton onClick={() => onIconClick(image)}>
            <FullscreenIcon
              fontSize='large'
              color='primary'
            ></FullscreenIcon>
          </IconButton>
        )}
      </Box>
      {/* <Suspense fallback={<div>asdasdas</div>}> */}
      <ImageComparisonSliderV2
        key={image.linkAfter + image.linkBefore}
        photo={image}
        onImagesLoad={loadImage}
      />
      {/* </Suspense> */}
    </Box>
  );
}
