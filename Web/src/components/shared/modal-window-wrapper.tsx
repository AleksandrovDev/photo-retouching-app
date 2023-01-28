import { Box } from '@mui/material';
import React from 'react';

export const ModalWindowWrapper = (props) => {
  return <Box
  bgcolor={'white'}
  margin={10}
  width={'50%'}
  height={'auto'}
  >
    <Box display={'flex'} justifyContent={'center'}>{props.children}</Box>
    
  </Box>
}