import React from "react";
import { CategoriesDataStore } from "./categories.data-store";
import { EntityTypesDataStore } from "./entity-types.data-store";
import { PhotosDataStore } from "./photos.data-store";

export class AdminDataStores {
  constructor(
    public readonly categoriesDataStore: CategoriesDataStore,
    public readonly photosDataStore: PhotosDataStore,
    public readonly entityTypesDataStore: EntityTypesDataStore,
  ) {
    console.log('Admin Data store constructor')
  }
}

export const AdminDataStoresContext = React.createContext<AdminDataStores | null>(null)