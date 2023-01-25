import { Backdrop, Box, Button, TextField, Typography } from '@mui/material';
import React from 'react';
import { CategoryAutocomplete } from '../autocomplete/categories-autocomplete';
import { ModalWindow } from '../shared/ModalWindow';
import { AdminUiStoresContext } from '../ui-stores/admin.ui-store';

export function CreateBackdrop(props) {
	const uiStorages = React.useContext(AdminUiStoresContext);

	const [photoName, setPhotoName] = React.useState('');
	const [photoDescription, setPhotoDescription] = React.useState('');
	const [photoBefore, setPhotoBefore] = React.useState(undefined);
	const [photoAfter, setPhotoAfter] = React.useState(undefined);
	const [category, setCategory] = React.useState(undefined);

	async function sendCreateRequest() {
		const data = new FormData();
		console.log(uiStorages.selectedRows, 'selected')
		data.append('photoBefore', photoBefore, `${photoName}_before.jpg`);
		data.append('photoAfter', photoAfter, `${photoName}_after.jpg`);

		data.append('name', photoName);
		data.append('description', photoDescription);
		if (category) {
			data.append('categoryId', category.id);
		}
		await props.uiStore.createPhoto(data);
	}

	function handlePhotoBefore(e) {
		setPhotoBefore(e.target.files[0]);
	}

	function handlePhotoAfter(e) {
		setPhotoAfter(e.target.files[0]);
	}

	const handleAutocompleteChange = React.useCallback((e, value) => {
		setCategory(value);
		e.stopPropagation();
	}, []);

	return (
		<Backdrop
			open={props.open}
			onClick={props.onClickHandler}
			sx={{
				zIndex: (theme) => theme.zIndex.drawer + 1,
				backgroundColor: '#000000cc',
			}}
		>
			<ModalWindow>
				<Box
					display={'flex'}
					flexDirection={'column'}
				>
					<TextField
						label={'Name'}
						value={photoName}
						onClick={(e) => e.stopPropagation()}
						onChange={(e) => setPhotoName(e.target.value)}
						margin='dense'
					></TextField>

					<TextField
						multiline
						maxRows={4}
						label={'Description'}
						value={photoDescription}
						onClick={(e) => e.stopPropagation()}
						onChange={(e) => setPhotoDescription(e.target.value)}
						margin='dense'
					></TextField>
					<CategoryAutocomplete onChangeHandler={handleAutocompleteChange} />

					<input
						type={'file'}
						hidden
						id='attachPhotoBefore'
						onClick={(e) => e.stopPropagation()}
						onChange={(e) => {
							handlePhotoBefore(e);
						}}
					></input>
					<input
						type={'file'}
						hidden
						id='attachPhotoAfter'
						onClick={(e) => e.stopPropagation()}
						onChange={(e) => {
							handlePhotoAfter(e);
						}}
					></input>
					<label htmlFor='attachPhotoBefore'>
						<Button
							color='secondary'
							variant='outlined'
							onClick={(e) => {
								e.stopPropagation();
							}}
							component='span'
						>
							Upload Photo Before
						</Button>
						<Typography>{photoBefore?.name}</Typography>
					</label>

					<label htmlFor='attachPhotoAfter'>
						<Button
							color='secondary'
							variant='outlined'
							onClick={(e) => {
								e.stopPropagation();
							}}
							component='span'
						>
							Upload Photo After
						</Button>
						<Typography>{photoAfter?.name}</Typography>
					</label>

					<Button
						variant='contained'
						onClick={() => sendCreateRequest()}
					>
						Create Photo
					</Button>
				</Box>
			</ModalWindow>
		</Backdrop>
	);
}
