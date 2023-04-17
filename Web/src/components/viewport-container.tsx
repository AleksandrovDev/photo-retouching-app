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
        backgroundSize: 'cover',
        // maxHeight: '300px',
        backgroundPosition: 'top',
        backgroundImage: `url(${backgroundPicture})`,
        willChange: 'transform', // safari slows down transition due to pooe performance with filters
        transition: '2.9s',
        backgroundColor: backgroundColor || 'primary.main',
        // top: '0',
        // left: '0',
        // backfaceVisibility: 'hidden',
        // zIndex: '-1',
        // position: 'absolute',
      }}
    >
      {preloadedImages &&
        preloadedImages.map((preloadedImage, index) => (
          <div
            key={preloadedImage + index}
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
