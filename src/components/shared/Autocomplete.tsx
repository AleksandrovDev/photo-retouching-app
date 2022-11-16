import { Autocomplete as AutocompleteMui, TextField } from '@mui/material';
import React from 'react';

function Autocomplete({ onChangeHandler, categoryNames, selectedCategory }) {
	console.log('Autocomplete rendering');
	return (
		<AutocompleteMui
			sx={{ width: '30%' }}
			onChange={onChangeHandler}
      defaultValue={selectedCategory}
      inputValue={selectedCategory}
      disableClearable
			renderInput={(params) => (
				<TextField
					variant='outlined'
					{...params}
					label={'Categories'}
					color={'secondary'}
					sx={{
						'& .MuiInputBase-input': {
							// color: 'primary.main',
						},
						'& .MuiAutocomplete-clearIndicator': {
							// color: 'primary.main',
						},
						'& .MuiAutocomplete-popupIndicator': {
							color: 'secondary.main',
						},
						'& .MuiFormLabel-root': {
							color: 'secondary.main',
						},
						'& .MuiOutlinedInput-root': {
							'& fieldset': {
								borderColor: 'secondary.main',
							},
							'&:hover fieldset': {
								// borderColor: 'primary.main',
							},
							'&.Mui-focused fieldset': {
								// borderColor: 'primary.main',
							},
						},
					}}
				/>
			)}
			options={categoryNames}
		></AutocompleteMui>
	);
}

export default React.memo(Autocomplete);
