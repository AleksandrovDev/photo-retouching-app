import {
  ImageListItem,
  ImageListItemProps,
  styled,
} from '@mui/material';
import React, { useState } from 'react';
import { API_URL } from '../../constants';

interface SmoothImageListItemProp extends ImageListItemProps {
  isLoading: boolean;
}

export const SmoothImageListItem = styled(ImageListItem, {
  shouldForwardProp: (prop) => {
    return prop !== 'isLoading';
  },
})<SmoothImageListItemProp>(({ isLoading }) => ({
  transition: 'all 2s',
  ...{
    opacity: isLoading ? 0 : 1,
  },
}));

export function GalleryImage({ image, backdropHandler }) {
  const [isLoading, setLoading] = useState(true);
  const [isHovered, setIsHowered] = useState(false);
	
	
	// TODO: Add label on hover?
  const addLabelOnImage = () => {
    setIsHowered(true);
  };

  return isHovered ? (
    <SmoothImageListItem
      key={image.linkAfter}
      isLoading={isLoading}
      onMouseEnter={() => setIsHowered(true)}
      onMouseLeave={() => setIsHowered(false)}
    >
      <img
        src={`${API_URL}/${image.linkAfter}`}
        onClick={() => backdropHandler(image)}
        onLoad={() => setLoading(false)}
      />
    </SmoothImageListItem>
  ) : (
    <SmoothImageListItem
      key={image.linkAfter}
      isLoading={isLoading}
      onMouseOver={() => addLabelOnImage()}
      onMouseLeave={() => addLabelOnImage()}
    >
      <img
        src={`${API_URL}/${image.linkAfter}`}
        onClick={() => backdropHandler(image)}
        onLoad={() => setLoading(false)}
      />
    </SmoothImageListItem>
  );
}
