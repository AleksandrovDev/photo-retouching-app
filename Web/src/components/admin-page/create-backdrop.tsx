import { Backdrop } from '@mui/material';
import React from 'react';
import { ModalWindowWrapper } from '../shared/modal-window-wrapper';
import { AdminUiStoresContext } from '../ui-stores/admin.ui-store';
import { CreateCategoryForm } from './create-category-form';
import { CreatePhotoForm } from './create-photo-form';

export function CreateBackdrop(props) {
	const uiStorages = React.useContext(AdminUiStoresContext);
	const currentEntityType = uiStorages.entityTypesUiStore.selectedEntityType;

	return (
		<Backdrop
			open={props.open}
			onClick={props.onClickHandler}
			sx={{
				zIndex: (theme) => theme.zIndex.drawer + 1,
				backgroundColor: '#000000cc',
			}}
		>
			<ModalWindowWrapper>
				{currentEntityType.id === 'photo' ? <CreatePhotoForm /> : <CreateCategoryForm />}
			</ModalWindowWrapper>
		</Backdrop>
	);
}
