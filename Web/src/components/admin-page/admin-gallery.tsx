import React, { useCallback, useContext, useState } from 'react';
import { AdminUiStoresContext } from '../ui-stores/admin.ui-store';
import { ImageList, ImageListItem } from '@mui/material';
import { API_URL } from '../../constants';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import Draggable from '../shared/draggable';
import { observer } from 'mobx-react-lite';

export const AdminGallery = observer(() => {
	const storages = useContext(AdminUiStoresContext);

	const moveImage = useCallback((previousIndex, newIndex) => {
		const removedImage = storages.photosUiStore.photos.splice(
			previousIndex,
			1
		)[0];
		storages.photosUiStore.photos.splice(newIndex, 0, removedImage);
		storages.photosUiStore.photos.forEach((photo, index) => {
			photo.order = index;
			return photo;
		});
	}, []);

	return (
		<DndProvider backend={HTML5Backend}>
			<ImageList
				cols={4}
				variant='masonry'
			>
				{storages.photosUiStore.photos
					.slice()
					.sort((a, b) => a.order - b.order)
					.map((photo, index) => (
						<Draggable
							id={photo.id}
							isDragging={true}
							index={index}
							moveImage={moveImage}
						>
							<ImageListItem>
								<img
									src={`${API_URL}/images/${photo.linkAfter}`}
									style={{
										objectFit: 'contain',
									}}
								></img>
							</ImageListItem>
						</Draggable>
					))}
			</ImageList>
		</DndProvider>
	);
});
