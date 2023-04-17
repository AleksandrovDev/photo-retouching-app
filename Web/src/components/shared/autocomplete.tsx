import {
  Autocomplete as AutocompleteMui,
  Skeleton,
  TextField,
} from '@mui/material';
import React from 'react';

export interface AutocompleteProps {
  onChangeHandler: (e, value) => void;
  options: any[];
  loading: boolean;
  label: string;
  selectedValue?: any;
}

// TODO: When click on arrow to select categories set focus on autocomplete

function Autocomplete(props: AutocompleteProps) {
  const { onChangeHandler, options, loading, label } = props;
  console.debug('Autocomplete rendering');

  return loading ? (
    <Skeleton
      variant='rounded'
      width={'100%'}
      height={40}
    />
  ) : (
    <AutocompleteMui
      onChange={(e, value) => {
        e.stopPropagation();
        onChangeHandler && onChangeHandler(e, value);
      }}
      fullWidth
      onClose={(e) => e.stopPropagation()}
      options={options}
      getOptionLabel={(option: any) => option?.name}
      isOptionEqualToValue={(option, value) => option?.id === value?.id}
      disableClearable
      value={props.selectedValue}
      renderInput={(params) => (
        <TextField
          // onClick={(e) => e.stopPropagation()}
          onSelect={(e) => e.stopPropagation()}
          variant='outlined'
          {...params}
          label={label}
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
