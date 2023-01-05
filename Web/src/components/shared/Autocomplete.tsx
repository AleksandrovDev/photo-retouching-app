import { Autocomplete as AutocompleteMui, TextField } from '@mui/material';
import React from 'react';

function Autocomplete({ onChangeHandler, options, selectedOption }) {
	console.log('Autocomplete rendering', options);
	return (
		<AutocompleteMui
			onChange={onChangeHandler}
			options={options}
			// defaultValue={selectedOption}
			// inputValue={selectedOption}
			disableClearable
			renderInput={(params) => (
				<TextField
				onClick={(e) => e.stopPropagation()}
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
		></AutocompleteMui>
	);
}

export default React.memo(Autocomplete);
