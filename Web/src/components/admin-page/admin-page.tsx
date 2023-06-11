import { Box, Skeleton } from '@mui/material';
import React from 'react';
import { AdminHeader } from './admin-header';
import { AdminUiStoresContext } from '../ui-stores/admin.ui-store';
import { Backdrop } from './backdrop';
import { DataGrid } from './data-grid';
import { observer } from 'mobx-react-lite';
import { mapper } from '../../helpers/mappers/photoMappers';
import { CreateCategoryForm } from './forms/create-category-form';
import { CreatePhotoForm } from './forms/create-photo-form';
import { UpdatePhotoForm } from './forms/update-photo-form';
import { UpdateCategoryForm } from './forms/update-category-form';
import { API_URL } from '../../constants';
import { AdminGallery } from './admin-gallery';

// TODO: Optimize performance for admin page
// TODO: Don't close create forms on click away

export const AdminPage = observer(() => {
  console.debug('Rendering admin page');
  const uiStorages = React.useContext(AdminUiStoresContext);
  const currentEntityTypeId =
    uiStorages.entityTypesUiStore.selectedEntityType?.id;

  const [createBackdrop, setCreateBackdrop] = React.useState(false);
  const [updateBackdrop, setUpdateBackdrop] = React.useState(false);

  console.log(uiStorages.rows);
  const rows = uiStorages.rows.map((row) => {
    const currentMapper = mapper[currentEntityTypeId];
    return currentMapper(row);
  });

  console.debug(currentEntityTypeId, rows, 'rows');

  const columns = uiStorages.columns;
  console.debug(columns, 'columns');

  const columnsWithRenderFunctions = columns.map((column) => {
    if (column.field.includes('link')) {
      return {
        ...column,
        renderCell: (params) => {
          return (
            <img
              width={50}
              height={50}
              src={`${API_URL}/images/${params.value}`}
              alt={'After'}
            />
          );
        },
      };
    }

    return column;
  });

  const actions = [
    {
      name: 'create',
      handleAction: () => setCreateBackdrop(true),
    },
    {
      name: 'update',
      handleAction: () => {
        setUpdateBackdrop(true);
      },
    },
    {
      name: 'delete',
      handleAction: () => uiStorages.deleteSelectedRows(),
    },
  ]
  
  return (
    <>
      <AdminHeader actions={actions} />
      <Box display={'flex'}>
        {createBackdrop ? (
          <Backdrop
            open={createBackdrop}
            // onClickHandler={() => setCreateBackdrop(false)}
          >
            {currentEntityTypeId === 'photo' ? (
              <CreatePhotoForm onClose={() => setCreateBackdrop(false)} />
            ) : (
              <CreateCategoryForm onClose={() => setCreateBackdrop(false)} />
            )}
          </Backdrop>
        ) : null}

        {updateBackdrop ? (
          <Backdrop
            open={updateBackdrop}
            // onClickHandler={() => setUpdateBackdrop(false)}
          >
            {currentEntityTypeId === 'photo' ? (
              <UpdatePhotoForm onClose={() => setUpdateBackdrop(false)}/>
            ) : (
              <UpdateCategoryForm onClose={() => setUpdateBackdrop(false)}/>
            )}
          </Backdrop>
        ) : null}

        {!uiStorages.rowsUiStore.isReady ? (
          <Skeleton
            variant='rounded'
            width={'100%'}
            height={250}
          />
        ) : (
          <DataGrid
            rows={rows}
            columns={columnsWithRenderFunctions}
          />
        )}
      </Box>
      <AdminGallery></AdminGallery>
    </>
  );
});
