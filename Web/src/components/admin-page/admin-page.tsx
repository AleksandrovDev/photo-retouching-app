import { Box, Skeleton } from '@mui/material';
import React from 'react';
import { CreateBackdrop } from './create-backdrop';
import { SidebarMenu } from './sidebar-menu';
import CategoryIcon from '@mui/icons-material/Category';
import InsertPhotoIcon from '@mui/icons-material/InsertPhoto';
import { AdminHeader } from './admin-header';
import { DataGrid } from './data-grid';
import { CategoriesApiStorage } from '../../api/categories/categories-api-storage';
import { CategoriesApi } from '../../api/categories/categories-api';
import { AdminProvider } from '../../compatibility/admin-provider';

export function AdminPage() {
	console.log('Rendering admin page');
	const [loading, setLoading] = React.useState(true);
	const [backdrop, setCreateBackdrop] = React.useState(false);
	const [photos, setPhotos] = React.useState([]);

	const categoriesApi = new CategoriesApi();
	const categoriesStorage = new CategoriesApiStorage(categoriesApi);

	React.useEffect(() => {
		const fetchData = async () => {
			const res = await fetch('http://localhost:9000/photos');
			const data = await res.json();
			setPhotos(data);
			setLoading(false);
			console.log(await categoriesStorage.getAll());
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
	]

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
		}
	]

	return (

		<>
		<AdminProvider storages={{
			categoriesStorage
		}}>
			<AdminHeader actions={actions} />
			<Box display={'flex'}>
				<SidebarMenu
					options={[
						{ icon: <InsertPhotoIcon />, name: 'Photos' },
						{ name: 'Categories', icon: <CategoryIcon /> },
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
					<DataGrid rows={photoRows} columns={columns}/>
				)}
			</Box>
			</AdminProvider>
		</>
	);
}
