import React from 'react';
import Autocomplete from '../../shared/autocomplete';
import { AdminUiStoresContext } from '../../ui-stores/admin.ui-store';

export interface EntityTypesAutocompleteProps {
  onChangeHandler: (event, value) => void;
}

export const EntityTypesAutocomplete = (props: EntityTypesAutocompleteProps) => {
  console.debug('Entity types autocomplete renedering');

  const store = React.useContext(AdminUiStoresContext);

  const options = store.entityTypesUiStore.entityTypes;

  return <Autocomplete
    options={options}
    // onChangeHandler={(_, value) => store.entityTypesUiStore.setSelectedEntityType(value)}
    onChangeHandler={props.onChangeHandler}
    loading={!store.entityTypesUiStore.isReady}
    label={'Entity Types'}
    selectedValue={store.entityTypesUiStore.selectedEntityType}
  ></Autocomplete>
}