import React from 'react';
import { CategoriesUiStore } from './categories.ui-store';
import { EntityTypesUiStore } from './entity-types.ui-store';
import { PhotosUiStore } from './photos.ui-store';

export class AdminUiStores {
	constructor(
		public readonly categoriesUiStore: CategoriesUiStore,
		public readonly photosUiStore: PhotosUiStore,
		public readonly entityTypesUiStore: EntityTypesUiStore,
		) {
		this.init();
	}

	public init() {
		this.categoriesUiStore.init();
		this.entityTypesUiStore.init();
	}

	public async createCategory(categoryName: string) {
		return this.categoriesUiStore.createCategory({ name: categoryName });
	}

	// public setCurrentEntity(enityType: string) {
	// 	return '1';
	// }

	public get rows() {
		return {}
	}

	public get columns() {
		return {}
	}
}

export const AdminUiStoresContext = React.createContext<AdminUiStores | null>(
	null
);
