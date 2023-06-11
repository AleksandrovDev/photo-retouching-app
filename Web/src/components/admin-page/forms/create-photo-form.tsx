import React from 'react';
import { AdminUiStoresContext } from '../../ui-stores/admin.ui-store';
import { PhotoForm } from './photo-form';

// TODO: Add form validation

export const CreatePhotoForm = (props) => {
  const uiStorages = React.useContext(AdminUiStoresContext);

  async function sendCreateRequest(data) {
    const formData = new FormData();
    if (data.photoBefore) {
      const format = data.photoBefore.name.split('.').slice(-1).join('');
      formData.append(
        'photoBefore',
        data.photoBefore,
        `${data.photoName}_before.${format}`,
      );
    }

    if (data.photoAfter) {
      const format = data.photoAfter.name.split('.').slice(-1).join('');
      formData.append(
        'photoAfter',
        data.photoAfter,
        `${data.photoName}_after.${format}`,
      );
    }
    
    formData.append('name', data.photoName);
    formData.append('model', data.photoModel);
    formData.append('photographer', data.photographer);
    formData.append('description', data.photoDescription);

    if (data.category) {
      formData.append('categoryId', data.category.id);
    }

    await uiStorages.create(formData);
  }

  return (
    <PhotoForm
      onSubmit={sendCreateRequest}
      submitButtonTitle={'Create Photo'}
      {...props}
    />
  );
};
