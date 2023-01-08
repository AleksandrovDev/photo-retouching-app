import { Backdrop, Box, Button, TextField } from '@mui/material';
import React from 'react';
import Autocomplete from '../shared/Autocomplete';

export function CreateBackdrop(props) {
	const [photoName, setPhotoName] = React.useState(null);
	const [photoDescription, setPhotoDescription] = React.useState(null);
	const [photoBefore, setPhotoBefore] = React.useState(null);
	const [photoAfter, setPhotoAfter] = React.useState(null);
	const [category, setCategory] = React.useState(null);
	const [categories, setCategories] = React.useState([]);

	React.useEffect(() => {
		const fetchCategories = async () => {
			const resCategories = await fetch('http://localhost:9000/categories');
			const categories = await resCategories.json();

			const categoryNames = categories.map((category) => category.name);

			setCategories(categoryNames);
		};

		fetchCategories().catch(console.error);
	}, []);

	function sendCreateRequest() {
		const data = new FormData();
		data.append('photoBefore', photoBefore, `${photoName}_before.jpg`);
		data.append('photoAfter', photoAfter, `${photoName}_after.jpg`);

		data.append('name', photoName);
		data.append('description', photoDescription);
		data.append('categoryId', category);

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
				{/* <TextField
					multiline
					maxRows={4}
					label={'Category'}
					value={category}
					onClick={(e) => e.stopPropagation()}
					onChange={(e) => setCategory(e.target.value)}
				></TextField> */}
				<Autocomplete
					options={categories}
					selectedOption={categories[0]}
					onChangeHandler={(e) => {
						setCategory(e.target.value);
						e.stopPropagation();
					}}
				/>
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
