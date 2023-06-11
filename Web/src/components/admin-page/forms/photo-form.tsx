import { Box, TextField, Button, Typography } from '@mui/material';
import React from 'react';
import { CategoryAutocomplete } from '../../autocomplete/categories-autocomplete';
import { AdminUiStoresContext } from '../../ui-stores/admin.ui-store';
import { API_URL } from '../../../constants';

// TODO: Add X button. Forbid close form on click away
// TODO: Implement Formik here
// TODO: Fix description color color when field selected
// TODO: Close form on successfull submit
export const PhotoForm = (props) => {
  const uiStorages = React.useContext(AdminUiStoresContext);

  const isUpdate =
    props.actionType === 'Update' &&
    props.selectedRow &&
    uiStorages.selectedRows.length === 1;
  const [row] = uiStorages.selectedRows;

  const [photoModel, setPhotoModel] = React.useState(isUpdate ? row.model : '');
  const [photoName, setPhotoName] = React.useState(isUpdate ? row.name : '');
  const [photographer, setPhotographer] = React.useState(
    isUpdate ? row.photographer : '',
  );
  const [photoDescription, setPhotoDescription] = React.useState(
    isUpdate ? row.description : '',
  );
  const [photoBefore, setPhotoBefore] = React.useState(
    isUpdate ? row.photoBefore : undefined,
  );
  const [photoAfter, setPhotoAfter] = React.useState(
    isUpdate ? row.photoAfter : undefined,
  );
  const [category, setCategory] = React.useState(
    isUpdate
      ? {
          id: row.category?.id,
          name: row.category?.name,
        }
      : undefined,
  );

  const [uploadedImageBefore, setUploadedImageBefore] = React.useState(
    isUpdate ? (
      <img
        src={`${API_URL}/images/${row?.linkBefore}`}
        width={'50px'}
        style={{ display: 'block' }}
      />
    ) : null,
  );

  const [uploadedImageAfter, setUploadedImageAfter] = React.useState(
    isUpdate ? (
      <img
        src={`${API_URL}/images/${row?.linkAfter}`}
        width={'50px'}
        style={{ display: 'block' }}
      />
    ) : null,
  );

  const data = {
    photoName,
    photoModel,
    photographer,
    photoDescription,
    photoBefore,
    photoAfter,
    category,
  };

  function handlePhotoBefore(e) {
    setPhotoBefore(e.target.files[0]);
    setUploadedImageBefore(
      <img
        src={URL.createObjectURL(e.target.files[0])}
        width={'50px'}
        style={{ display: 'block' }}
      />,
    );
  }

  function handlePhotoAfter(e) {
    setPhotoAfter(e.target.files[0]);
    setUploadedImageAfter(
      <img
        src={URL.createObjectURL(e.target.files[0])}
        width={'50px'}
        style={{ display: 'block' }}
      />,
    );
  }

  const handleAutocompleteChange = React.useCallback((e, value) => {
    setCategory(value);
    e.stopPropagation();
  }, []);

  return (
    <Box
      display={'flex'}
      flexDirection={'column'}
      // onClick={(e) => e.preventDefault()}
    >
      <TextField
        label={'Name'}
        value={photoName}
        onClick={(e) => e.stopPropagation()}
        onChange={(e) => setPhotoName(e.target.value)}
        margin='dense'
      ></TextField>

      <TextField
        label={'Model'}
        value={photoModel}
        onClick={(e) => e.stopPropagation()}
        onChange={(e) => setPhotoModel(e.target.value)}
        margin='dense'
      ></TextField>

      <TextField
        label={'Photographer'}
        value={photographer}
        onClick={(e) => e.stopPropagation()}
        onChange={(e) => setPhotographer(e.target.value)}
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

      <CategoryAutocomplete
        onChangeHandler={handleAutocompleteChange}
        initialValue={category}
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
          color='secondary'
          variant='outlined'
          onClick={(e) => {
            e.stopPropagation();
          }}
          component='span'
        >
          Upload Photo Before
        </Button>
        {uploadedImageBefore}
        <Typography>
          {isUpdate ? row?.linkBefore : photoBefore?.name}
        </Typography>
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
        {uploadedImageAfter}
        <Typography>{isUpdate ? row?.linkAfter : photoAfter?.name}</Typography>
      </label>

      <Button
        variant='contained'
        onClick={() => {
          props.onSubmit(data);
          props.onClose();
        }}
      >
        {props.submitButtonTitle}
      </Button>
      <Button
        variant='contained'
        onClick={() => props.onClose()}
      >
        Close
      </Button>
    </Box>
  );
};
