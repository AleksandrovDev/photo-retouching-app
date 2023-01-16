import { Box, Button, Typography } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import React from 'react';
import { CreateBackdrop } from './create-backdrop';
import { Link as RouterLink } from 'react-router-dom';

enum ACTIONS {
	CREATE = 'create',
	UPDATE = 'update',
	DELETE = 'delete',
}

export function AdminPage() {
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
		}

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

	return (
		<>
			{backdrop ? (
				<CreateBackdrop
					open={backdrop}
					onClickHandler={() => setCreateBackdrop(false)}
					initiateLoading={() => setLoading(true)}
				/>
			) : null}
			<Button
				variant='outlined'
				color='secondary'
				onClick={() => setCreateBackdrop(true)}
			>
				<Typography
					variant='body1'
					color={'secondary'}
				>
					{ACTIONS.CREATE}
				</Typography>
			</Button>
			<Button
				component={RouterLink}
				to={'/portfolio'}
				variant='outlined'
				color='secondary'
				onClick={() => setCreateBackdrop(true)}
			>
				<Typography
					variant='body1'
					color={'secondary'}
				>
					Go to portfolio
				</Typography>
			</Button>
			{loading ? (
				'Loading'
			) : (
				<Box sx={{ height: 400, width: '100%' }}>
					<DataGrid
					autoHeight
					// autoPageSize
					checkboxSelection
					disableSelectionOnClick
						sx={{
							color: 'secondary',
							backgroundColor: 'secondary',
						}}
						columns={[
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
								// renderCell: (params) => {
								// 	return <Autocomplete options={categories} selectedOption={categories[0]} onChangeHandler/>
								// }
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
						]}
						rows={photoRows}
					/>
				</Box>
			)}
		</>
	);
}
