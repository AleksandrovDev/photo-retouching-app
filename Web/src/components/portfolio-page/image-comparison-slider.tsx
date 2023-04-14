import React, { useEffect, useState } from 'react';
import { ImgComparisonSlider } from '@img-comparison-slider/react';
import { Box, CircularProgress, Typography } from '@mui/material';
import { API_URL } from '../../constants';

// TODO: Refactor this mess
// Make wrapper for photo which return iv with this foto with implemented comparison slider

export function ImageComparisonSlider({ photo }) {
  const [isLoadingBefore, setLoadingStateBefore] = useState(false);
  const [isLoadingAfter, setLoadingStateAfter] = useState(false);

  const labelStyles: React.CSSProperties = {
    background: '#fff',
    border: '1px solid #c0c0c0',
    borderRadius: '12px',
    color: '#2e3452',
    opacity: '0.7',
    padding: '12px',
    position: 'absolute',
    top: '50%',
    transform: 'translateY(-50%)',
    lineHeight: '100%',
  };

  function isLoaded() {
    return !isLoadingBefore && !isLoadingAfter;
  }

  useEffect(() => {
    setLoadingStateBefore(true);
    setLoadingStateAfter(true);
  }, [photo]);

  return (
    <Box
      style={{
        height: '70%',
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        position: 'relative',
      }}
    >
      <Box style={{ height: '100%', position: 'absolute' }}>
        <Box
          display={'flex'}
          height={'80%'}
          alignItems={'center'}
          sx={
            isLoaded()
              ? { display: 'none', transition: 'opacity 2s', opacity: 0 }
              : { display: 'flex', justifyContent: 'center', opacity: 1 }
          }
        >
          <CircularProgress
            sx={
              isLoaded()
                ? { display: 'none', transition: 'opacity 10s', opacity: 0 }
                : { display: 'flex', justifyContent: 'center', opacity: 1 }
            }
          ></CircularProgress>
        </Box>
        <ImgComparisonSlider
          onClick={(e) => {
            e.stopPropagation();
          }}
          className={'slider-example-split-line'}
          style={
            isLoaded()
              ? {
                  display: 'flex',
                  opacity: 1,
                  height: '100%',
                  transition: 'opacity 1s',
                }
              : { opacity: 0 }
          }
        >
          <figure
            slot='first'
            className='before'
            style={
              isLoaded()
                ? {
                    height: '100%',
                    margin: 0,
                    display: 'flex',
                    opacity: 1,
                    transition: 'opacity 4s',
                  }
                : { opacity: 0 }
            }
          >
            <img
              alt='before'
              height={'100%'}
              width={'100%'}
              onLoad={() => setLoadingStateBefore(false)}
              src={`${API_URL}/${photo.linkBefore}`}
              loading={'lazy'}
              style={{ objectFit: 'contain' }}
            />
            <figcaption style={{ ...labelStyles, left: '12px' }}>
              Before
            </figcaption>
          </figure>
          <figure
            slot='second'
            className='before'
            style={
              isLoaded()
                ? {
                    height: '100%',
                    margin: 0,
                    display: 'flex',
                    opacity: 1,
                    transition: 'opacity 4s',
                  }
                : { opacity: 0 }
            }
          >
            <img
              alt='after'
              height={'100%'}
              width={'100%'}
              loading={'lazy'}
              onLoad={() => setLoadingStateAfter(false)}
              src={`${API_URL}/${photo.linkAfter}`}
              style={{ objectFit: 'contain' }}
            />
            <figcaption style={{ ...labelStyles, right: '12px' }}>
              After
            </figcaption>
          </figure>
        </ImgComparisonSlider>
        <Typography
          variant='body1'
          sx={{ textAlign: 'center', color: 'primary.main', marginTop: '1%' }}
        >
          {photo.model ? `Model: ${photo.model}` : ''}{' '}
          {photo.photographer ? `Photographer: ${photo.photographer}` : ''}
          <br></br>
          {photo.description}
        </Typography>
      </Box>
    </Box>
  );
}
