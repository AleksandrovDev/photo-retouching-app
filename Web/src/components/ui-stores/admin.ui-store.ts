import { makeAutoObservable, toJS, when } from 'mobx';
import React from 'react';
import { EntityType } from '../../business/entity-types/entity-type';
import { CategoriesUiStore } from './categories.ui-store';
import { ColumnsUiStore } from './columns.ui-store';
import { EntityTypesUiStore } from './entity-types.ui-store';
import { PhotosUiStore } from './photos.ui-store';
import { RowsUiStore } from './rows.ui-store';

export class AdminUiStores {
	private selectedRowIdsInternal: string[] = [];
	public selectedRows: any[] = [];

	constructor(
		public readonly categoriesUiStore: CategoriesUiStore,
		public readonly photosUiStore: PhotosUiStore,
		public readonly entityTypesUiStore: EntityTypesUiStore,
		public readonly columnsUiStore: ColumnsUiStore,
		public readonly rowsUiStore: RowsUiStore,
		) {
			makeAutoObservable(this);
		this.init();
	}

	public init() {
		this.categoriesUiStore.init();
		this.entityTypesUiStore.init();
		this.loadColumns();
		this.loadRows();
	}

	public async createCategory(categoryName: string) {
		return this.categoriesUiStore.createCategory({ name: categoryName });
	}

	public get selectedRowsIds() {
		return toJS(this.selectedRowIdsInternal);
	}

	public get rows() {
		return this.rowsUiStore.rows;
	}

	public get columns() {
		return this.columnsUiStore.columns;
	}

	setSelectedRows(ids) {
		const rows = this.rowsUiStore.rows.filter((row) => ids.includes(row.id));
		this.selectedRows = rows;
		this.selectedRowIdsInternal = ids;
	}

	updateSelectedRows() {
		console.debug('updating selected rows')
		when(
			() => this.rowsUiStore.isReady,
			() => {
				this.selectedRows = this.rowsUiStore.rows.filter((row) => this.selectedRowIdsInternal.includes(row.id));
				this.selectedRowIdsInternal = this.selectedRows.map((row) => row.id);
			
			},
		)
	}

	async deleteSelectedRows() {
		const currentEntityType = this.entityTypesUiStore.selectedEntityType;
		const uiStore = currentEntityType.id === 'photo' ? this.photosUiStore : this.categoriesUiStore;


		await Promise.all(this.selectedRowIdsInternal.map(async (row) => {
			await uiStore.delete(row)
		}))

		await this.loadRows();
	}

	protected async loadColumns() {
		when(
			() => this.entityTypesUiStore.isReady,
			() => {
				const entityType = this.entityTypesUiStore.selectedEntityType;
				this.columnsUiStore.loadData(entityType.id);
			}
		)
	}

	protected async loadRows() {
		when(
			() => this.entityTypesUiStore.isReady,
			() => {
				const entityType = this.entityTypesUiStore.selectedEntityType;
				this.rowsUiStore.loadData(entityType.id);
			}
		)
	}

	async onEntityTypeChange(value: EntityType) {
		this.entityTypesUiStore.setSelectedEntityType(value);
		await this.loadColumns();
		await this.loadRows();
	}

	async create(data) {
		const currentEntityType = this.entityTypesUiStore.selectedEntityType;

		switch (currentEntityType.id) {
			case 'photo':
				await this.photosUiStore.createPhoto(data);
				break;
			case 'category':
				await this.categoriesUiStore.createCategory(data);
				break;
		}

		this.loadRows();
	}

	async update(data, id) {
		const currentEntityType = this.entityTypesUiStore.selectedEntityType;

		switch (currentEntityType.id) {
			case 'photo':
				await this.photosUiStore.updatePhoto(data, id);
				break;
			case 'category':
				await this.categoriesUiStore.updateCategory(data, id);
				break;
		}

		await this.loadRows();
		this.updateSelectedRows();
	}
}

export const AdminUiStoresContext = React.createContext<AdminUiStores | null>(
	null
);
