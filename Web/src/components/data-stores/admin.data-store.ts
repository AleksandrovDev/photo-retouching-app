import React from "react";
import { CategoriesDataStore } from "./categories.data-store";
import { ColumnsDataStore } from "./columns.data-store";
import { EntityTypesDataStore } from "./entity-types.data-store";
import { PhotosDataStore } from "./photos.data-store";
import { RowsDataStore } from "./rows.data-store";

export class AdminDataStores {
  constructor(
    public readonly categoriesDataStore: CategoriesDataStore,
    public readonly photosDataStore: PhotosDataStore,
    public readonly entityTypesDataStore: EntityTypesDataStore,
    public readonly columnsDataStore: ColumnsDataStore,
    public readonly rowsDataStore: RowsDataStore,
  ) {
    console.debug('Admin Data store constructor')
  }
}

export const AdminDataStoresContext = React.createContext<AdminDataStores | null>(null)