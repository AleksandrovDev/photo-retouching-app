import React from "react";
import { CategoriesDataStore } from "./categories.data-store";

export class AdminDataStores {
  constructor(
    public readonly categoriesDataStore: CategoriesDataStore
  ) {}
}

export const AdminDataStoresContext = React.createContext<AdminDataStores | null>(null)