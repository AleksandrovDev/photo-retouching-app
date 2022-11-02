import { Box, Typography } from '@mui/material';
import Grid from '@mui/material/Unstable_Grid2';
import React, { useState } from 'react';
import { CategorySideSlider } from './CategorySideSlider';
import { ImagesGallerySlider } from './ImagesGallerySlider';
import { ImageComparisonSlider } from './ImageComparisonSlider';
import before1 from '../../photos/before1.jpg';
import after1 from '../../photos/after1.jpg';
import before2 from '../../photos/before2.jpg';
import after2 from '../../photos/after2.jpg';
import before3 from '../../photos/DSC_3801-2.jpg До.jpg';
import after3 from '../../photos/DSC_3801-1 После.jpg';

export function Gallery() {
	const photos = [{
		before: before1,
		after: after1,
	},
	{
		before: before2,
		after: after2,
	},
	{
		before: before3,
		after: after3,
	},
];
	const [currentPhoto, setCurrentPhoto] = useState(photos[0]);

	function changeCurrentPhoto(photo) {
		setCurrentPhoto(photo)
	}

	return (
			<Grid
				container
				height={'92vh'}
        bgcolor={'black'}
				sx={{ color: 'primary.main' }}
			>
				<Grid
					height={'100%'}
					overflow={'hidden'}
					xs={2}
					md={2}
				>
					<Box
            display={'flex'}
            justifyContent={'center'}
						height={'94%'}
            width={'100%'}
					>
						<CategorySideSlider />
					</Box>
				</Grid>
        <Grid md={10} height={'85%'}>
          <Box display={'flex'} height={'100%'} sx={{marginBlockStart: '1em'}} flexDirection={'column'}>
          <ImageComparisonSlider photo={currentPhoto} />
          <Box display={'flex'} justifyContent={'center'} position='relative' padding={'1% 2%'}>
            <Typography variant='body1'>Model: model. Photography: photograph</Typography></Box>
          </Box>
          <Grid height={'10%'}>
            <Box height={'100%'} display={'flex'}>
            <ImagesGallerySlider photos={photos} onClick={changeCurrentPhoto}/>
            </Box>
          </Grid>
        </Grid>
			</Grid>
	);
}
