import { Box } from '@mui/material';
import React from 'react';

interface ViewPortContainerProps {
  children: any;
  backgroundColor?: string;
  backgroundPicture?: string;
  preloadedImages?: string[];
}

export function ViewPortContainer({
  children,
  backgroundColor,
  backgroundPicture,
  preloadedImages,
}: ViewPortContainerProps) {
  console.debug('rendering Viewport');

  const pictureDiv = (
    <Box
      style={{
        filter: 'brightness(50%)',
        width: '100%',
        backgroundSize: '100% 100%',
        backgroundPosition: 'top',
        backgroundImage: `url(${backgroundPicture})`,
        transition: '3s',
        backgroundColor: backgroundColor || 'primary.main',
      }}
    >
      {preloadedImages &&
        preloadedImages.map((preloadedImage) => (
          <div
            key={preloadedImage}
            style={{ backgroundImage: `url(${preloadedImage})` }}
          ></div>
        ))}
    </Box>
  );

  return (
    <Box
      style={{
        flexWrap: 'wrap',
        display: 'flex',
        height: '100%',
        overflow: 'hidden',
        boxShadow: '0px 5px 20px #000000',
        backgroundColor: backgroundColor || 'primary.main',
      }}
    >
      {backgroundPicture ? pictureDiv : ''}
      {children}
    </Box>
  );
}
