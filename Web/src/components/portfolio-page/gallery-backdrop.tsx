import { Backdrop, BackdropProps, Box } from "@mui/material";
import React from "react";
import { Photo } from "../../business/photos/photo";
import BottomGallerySlider from "./bottom-gallery-slider";
import { ImageComparisonSlider } from "./image-comparison-slider";

export interface GalleryBackdropProps extends BackdropProps {
  clickedPhoto: Photo;
  categoryPhotos: Photo[];
  onClickHandler: () => void;
}

function GalleryBackdrop({open, onClickHandler, clickedPhoto, categoryPhotos}: GalleryBackdropProps) {
  console.debug('renderbackdrop')
  const [selectedPhoto, setSelectedPhoto] = React.useState(null);

  const bottomGalleryClickHandler = React.useCallback((photo: Photo) => {
		setSelectedPhoto(photo);
	},[]);

  return (
    <Backdrop
				open={open}
				transitionDuration={{ appear: 2000, enter: 200, exit: 200 }}
				onClick={() => { onClickHandler(); setSelectedPhoto(null) }}
				sx={{ zIndex: (theme) => theme.zIndex.drawer + 1, backgroundColor: '#000000cc' }}
			>
				{selectedPhoto || clickedPhoto ? (
					<Box
						height={'100%'}
						width={'100%'}
						display={'flex'}
						flexDirection={'column'}
						justifyContent={'space-between'}
					>
						<Box height={'1%'}></Box>
						<ImageComparisonSlider photo={selectedPhoto || clickedPhoto} />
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
									onClickHandler={bottomGalleryClickHandler}
									photos={categoryPhotos}
									selectedPhoto={selectedPhoto || clickedPhoto}
								/>
							</Box>
						</Box>
					</Box>
				) : (
					''
				)}
			</Backdrop>
  )
}

export default React.memo(GalleryBackdrop);