import { Box, Skeleton } from '@mui/material';
import React from 'react';
import { AdminHeader } from './admin-header';
import CategoryIcon from '@mui/icons-material/Category';
import InsertPhotoIcon from '@mui/icons-material/InsertPhoto';
import { AdminUiStoresContext } from '../ui-stores/admin.ui-store';
import { CreateBackdrop } from './create-backdrop';
import { SidebarMenu } from './sidebar-menu';
import { DataGrid } from './data-grid';

export const AdminPage = (props) => {
	console.log('Rendering admin page');
	const [loading, setLoading] = React.useState(true);
	const [backdrop, setCreateBackdrop] = React.useState(false);
	const [photos, setPhotos] = React.useState([]);

	React.useEffect(() => {
		const fetchData = async () => {
			const res = await fetch('http://localhost:9000/photos');
			const data = await res.json();
			setPhotos(data);
			setLoading(false);
		};

		fetchData().catch(console.error);
	}, [loading]);
	// TODO: add autocomplete to choose current entity

	const photoRows = photos.map((photo) => ({
		id: photo.id,
		name: photo.name,
		category: photo.category?.name,
		description: photo.description,
		linkBefore: photo.linkBefore,
		linkAfter: photo.linkAfter,
	}));

	const columns = [
		{
			field: 'id',
			headerName: 'ID',
			width: 100,
		},
		{
			field: 'name',
			headerName: 'Name',
			width: 150,
		},
		{
			field: 'description',
			headerName: 'Description',
			width: 300,
		},
		{
			field: 'category',
			headerName: 'Category',
			width: 150,
		},
		{
			field: 'linkBefore',
			headerName: 'Photo before',
			width: 150,
			renderCell: (params) => {
				return (
					<img
						width={50}
						height={50}
						src={params.value}
						alt={'Before'}
					/>
				);
			},
		},
		{
			field: 'linkAfter',
			headerName: 'Photo after',
			width: 150,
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
		},
	];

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
			handleAction: () => {},
		},
	];

	const store = React.useContext(AdminUiStoresContext);

	return (
		<>
			<AdminHeader actions={actions} />
			<Box display={'flex'}>
				<SidebarMenu
					options={[
						{
							name: 'Photos',
							icon: <InsertPhotoIcon />,
							action: () => store.setCurrentEntity('Photos'),
						},
						{
							name: 'Categories',
							icon: <CategoryIcon />,
							action: () => store.setCurrentEntity('Categories'),
						},
					]}
				/>
				{backdrop ? (
					<CreateBackdrop
						open={backdrop}
						onClickHandler={() => setCreateBackdrop(false)}
						initiateLoading={() => setLoading(true)}
					/>
				) : null}

				{loading ? (
					<Skeleton
						variant='rounded'
						width={'100%'}
						height={250}
					/>
				) : (
					<DataGrid
						rows={photoRows}
						columns={columns}
					/>
				)}
			</Box>
		</>
	);
};
