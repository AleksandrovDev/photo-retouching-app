import {
	action,
	computed,
	makeAutoObservable,
	makeObservable,
	observable,
	toJS,
	when,
} from 'mobx';
import { UiStoreState } from '.';
import { Category } from '../../business/categories/category';
import { CategoriesDataStore } from '../data-stores/categories.data-store';
import { PhotosDataStore } from '../data-stores/photos.data-store';

export class CategoriesUiStore {
	protected state: UiStoreState = UiStoreState.LOADING;

	protected selectedCategoryInternal: Category;

	constructor(protected readonly categoriesDataStore: CategoriesDataStore) {
    makeAutoObservable(this);
    when(
      () => categoriesDataStore.isReady,
      () => this.init(),
    )
		console.log('constructor in categories ui store');
	}

	public async createCategory(createCategoryDto) {
		const newCategory = await this.categoriesDataStore.createCategory(
			createCategoryDto
		);
		return newCategory;
	}

	public updateCategory(id, updateCategoryDto) {
		return this.categoriesDataStore.updateCategory(id, updateCategoryDto);
	}

	public async init() {
		this.selectedCategoryInternal = this.categoriesDataStore.loadedData[0];
		this.state = UiStoreState.LOADED;
	}

	public get isReady() {
		return (
			this.state === UiStoreState.LOADED && this.categoriesDataStore.isReady
		);
	}

	public get selectedCategory() {
		return toJS(this.selectedCategoryInternal);
	}

	public get categories() {
		return this.categoriesDataStore.loadedData;
	}

	public get columns() {
		if (this.selectedCategory) {
			const columnsList = Object.keys(this.selectedCategory);

			return columnsList.map((column: string) => ({
				field: column,
				headerName: column,
				width: 100,
			}));
		}
		return [];
	}

	public async delete(id) {
		await this.categoriesDataStore.delete(id);
	}

	public fetch() {
		this.categoriesDataStore.init();
	}

	// Connect state with data store
	// Define base ui store?
	// Check if decorators are extented with class extension?
}
