import { Box, Skeleton } from '@mui/material';
import React from 'react';
import { AdminHeader } from './admin-header';
import CategoryIcon from '@mui/icons-material/Category';
import InsertPhotoIcon from '@mui/icons-material/InsertPhoto';
import { AdminUiStoresContext } from '../ui-stores/admin.ui-store';
import { CreateBackdrop } from './create-backdrop';
import { DataGrid } from './data-grid';
import { observer } from 'mobx-react';
import { mapper } from '../../helpers/mappers/photoMappers';

export const AdminPage = observer(() => {
	console.log('Rendering admin page');
	const uiStorages = React.useContext(AdminUiStoresContext);
	const currentEntityTypeId = uiStorages.entityTypesUiStore.selectedEntityType?.id;

	const [backdrop, setCreateBackdrop] = React.useState(false);

	// const photoRows = currentEntityTypeId === 'photo' ? 
	// // uiStorages.columns
	// uiStorages.photosUiStore.photos.map((photo) => {
	// 	const currentMapper = mapper[currentEntityTypeId];
	// 	return currentMapper(photo)
	// }) 
	// : uiStorages.categoriesUiStore.categories.map((photo) => {
	// 	const currentMapper = mapper[currentEntityTypeId];
	// 	return currentMapper(photo)
	// })

	const rows = uiStorages.rows.map((row) => {
		const currentMapper = mapper[currentEntityTypeId];
		return currentMapper(row)
	});
	console.log(rows, 'rows')
	
	const columns = uiStorages.columns;

	const columnsWithRenderFunctions = columns.map((column) => {
		if (column.field.includes('link')) {
			return {
				...column,
				renderCell: (params) => {
								return (
									<img
										width={50}
										height={50}
										src={params.value}
										alt={'After'}
									/>
								);
							},
			}
		}

		return column;
	})

	const actions = [
		{
			name: 'create',
			handleAction: () => setCreateBackdrop(true),
		},
		{
			name: 'update',
			handleAction: () => {},
		},
		{
			name: 'delete',
			handleAction: () => uiStorages.deleteSelectedRows(),
		},
	];

	

	return (
		<>
			<AdminHeader actions={actions} />
			<Box display={'flex'}>
				{/* <SidebarMenu
					options={[
						{
							name: 'Photos',
							icon: <InsertPhotoIcon />,
							action: (e, v) => uiStorages.entityTypesUiStore.setSelectedEntityType(v),
						},
						{
							name: 'Categories',
							icon: <CategoryIcon />,
							action: (e, v) => uiStorages.entityTypesUiStore.setSelectedEntityType(v),
						},
					]}
				/> */}
				{backdrop ? (
					<CreateBackdrop
						open={backdrop}
						onClickHandler={() => setCreateBackdrop(false)}
						uiStore={uiStorages.photosUiStore}
					/>
				) : null}

				{!uiStorages.photosUiStore.isReady ? (
					<Skeleton
						variant='rounded'
						width={'100%'}
						height={250}
					/>
				) : (
					<DataGrid
						rows={rows}
						columns={columnsWithRenderFunctions}
					/>
				)}
			</Box>
		</>
	);
});
