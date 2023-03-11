import React from "react"
import { AdminUiStoresContext } from "../../ui-stores/admin.ui-store";
import { PhotoForm } from "./photo-form"

export const UpdatePhotoForm = (props) => {
  const uiStorages = React.useContext(AdminUiStoresContext);
  async function updatePhoto(data) {
    console.debug(data, 'updateing')
    const formData = new FormData();
    if (data.photoBefore) {
      formData.append('photoBefore', data.photoBefore, `${data.photoName}_before.jpg`);
    }

    if (data.photoAfter) {
      formData.append('photoAfter', data.photoAfter, `${data.photoName}_after.jpg`);
    }
		
		formData.append('name', data.photoName);
		formData.append('description', data.photoDescription);

		if (data.category) {
			formData.append('categoryId', data.category?.id || data.category);
		}

		await uiStorages.update(formData, uiStorages.selectedRowsIds);
  }

  return <PhotoForm onSubmit={updatePhoto} selectedRow={true} actionType={'Update'} submitButtonTitle={'Update photo'}/>
}