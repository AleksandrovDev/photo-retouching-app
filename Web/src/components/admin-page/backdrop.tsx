import { Backdrop as MuiBackDrop } from '@mui/material';
import React from 'react';
import { ModalWindowWrapper } from '../shared/modal-window-wrapper';
import { AdminUiStoresContext } from '../ui-stores/admin.ui-store';
import { CreateCategoryForm } from './forms/create-category-form';
import { CreatePhotoForm } from './forms/create-photo-form';

export function Backdrop(props) {
	const uiStorages = React.useContext(AdminUiStoresContext);
	const currentEntityType = uiStorages.entityTypesUiStore.selectedEntityType;

	return (
		<MuiBackDrop
			open={props.open}
			onClick={props.onClickHandler}
			sx={{
				zIndex: (theme) => theme.zIndex.drawer + 1,
				backgroundColor: '#000000cc',
			}}
		>
			<ModalWindowWrapper>
				{props.children}
			</ModalWindowWrapper>
		</MuiBackDrop>
	);
}
