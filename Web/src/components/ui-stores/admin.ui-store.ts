import React from 'react';
import { CategoriesUiStore } from './categories.ui-store';
import { EntityTypesUiStore } from './entity-types.ui-store';
import { PhotosUiStore } from './photos.ui-store';

export class AdminUiStores {
	public selectedRows: string[] = [];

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

	setSelectedRows(ids) {
		this.selectedRows = ids;
	}

	async deleteSelectedRows() {
		await Promise.all(this.selectedRows.map(async (row) => {
			await this.photosUiStore.deletePhoto(row)
		}))
		await this.photosUiStore.fetchPhotos();
	}
}

export const AdminUiStoresContext = React.createContext<AdminUiStores | null>(
	null
);
