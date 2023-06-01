import React from 'react';
import { AdminUiStoresContext } from '../../ui-stores/admin.ui-store';
import { PhotoForm } from './photo-form';

export const UpdatePhotoForm = (props) => {
	const uiStorages = React.useContext(AdminUiStoresContext);

	async function updatePhoto(data) {
		console.debug(data, 'updating photo');
		const formData = new FormData();

		if (data.photoBefore) {
			const format = data.photoBefore.name.split('.').slice(-1).join('');

			formData.append(
				'photoBefore',
				data.photoBefore,
				`${data.photoName}_before.${format}`
			);
		}

		if (data.photoAfter) {
			const format = data.photoAfter.name.split('.').slice(-1).join('');

			formData.append(
				'photoAfter',
				data.photoAfter,
				`${data.photoName}_after.${format}`
			);
		}

		formData.append('name', data.photoName);
		formData.append('description', data.photoDescription);
		formData.append('photographer', data.photographer);
		formData.append('model', data.photoModel);

		if (data.category) {
			formData.append('categoryId', data.category.id);
		}

		await uiStorages.update(formData, uiStorages.selectedRowsIds);
	}

	return (
		<PhotoForm
			onClose={props.onClose}
			onSubmit={updatePhoto}
			selectedRow={true}
			actionType={'Update'}
			submitButtonTitle={'Update photo'}
		/>
	);
};
