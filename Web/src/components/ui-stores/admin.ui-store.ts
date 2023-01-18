import React from 'react';
import { CategoriesUiStore } from './categories.ui-store';

export class AdminUiStores {
	constructor(protected readonly categoriesUiStore: CategoriesUiStore) {}

	public async createCategory(categoryName: string) {
		return this.categoriesUiStore.createCategory({ name: categoryName });
	}

	public setCurrentEntity(enityType: string) {
		console.log(enityType);
		return '1';
	}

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
