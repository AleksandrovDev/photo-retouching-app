import { Backdrop, Box, Button, TextField } from '@mui/material';
import React from 'react';
import Autocomplete from '../shared/Autocomplete';
import CategoryAutocomplete from '../shared/CategoryAutocomplete';

export function CreateBackdrop(props) {
	const [photoName, setPhotoName] = React.useState(undefined);
	const [photoDescription, setPhotoDescription] = React.useState(undefined);
	const [photoBefore, setPhotoBefore] = React.useState(undefined);
	const [photoAfter, setPhotoAfter] = React.useState(undefined);
	const [category, setCategory] = React.useState(undefined);

	function sendCreateRequest() {
		const data = new FormData();
		data.append('photoBefore', photoBefore, `${photoName}_before.jpg`);
		data.append('photoAfter', photoAfter, `${photoName}_after.jpg`);

		data.append('name', photoName);
		data.append('description', photoDescription);
		if (category) {
			data.append('categoryId', category.id);
		}
		

		fetch('http://localhost:9000/photos', {
			method: 'POST',
			body: data,
		})
			.then((res) => res.json())
			.then((data) => props.initiateLoading());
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
	}, [])

	return (
		<Backdrop
			open={props.open}
			onClick={props.onClickHandler}
			sx={{ zIndex: (theme) => theme.zIndex.drawer + 1, backgroundColor: '#000000cc' }}
		>
			<Box
				display={'flex'}
				flexDirection={'column'}
			>
				<TextField
					label={'Name'}
					value={photoName}
					onClick={(e) => e.stopPropagation()}
					onChange={(e) => setPhotoName(e.target.value)}
				></TextField>

				<TextField
					multiline
					maxRows={4}
					label={'Description'}
					value={photoDescription}
					onClick={(e) => e.stopPropagation()}
					onChange={(e) => setPhotoDescription(e.target.value)}
				></TextField>
				{/* {loading ? 'Loading' : <Autocomplete
					options={categories}
					selectedOption={category}
					onChangeHandler={(e, value) => {
						setCategory(value);
						e.stopPropagation();
					}}
				/>} */}
				<CategoryAutocomplete onChangeHandler={handleAutocompleteChange}/>
				
				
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
						onClick={(e) => {
							e.stopPropagation();
						}}
						component='span'
					>
						Upload Photo Before
					</Button>
				</label>

				<label htmlFor='attachPhotoAfter'>
					<Button
						onClick={(e) => {
							e.stopPropagation();
						}}
						component='span'
					>
						Upload Photo After
					</Button>
				</label>

				<Button onClick={() => sendCreateRequest()}>Create Photo</Button>
			</Box>
		</Backdrop>
	);
}
