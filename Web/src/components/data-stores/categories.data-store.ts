import { makeAutoObservable } from 'mobx';
import { DataStoreState } from '.';
import { BaseApiStorage } from '../../api/base-api/base-api-storage';
import { Category } from '../../business/categories/category';

export class CategoriesDataStore {
	protected state: DataStoreState = DataStoreState.LOADING;
	protected data: Category[] = [];

	constructor(private readonly categoriesStorage: BaseApiStorage<Category>) {
		makeAutoObservable(this);
		this.init();
	}

	public init() {
		void this.loadCategories();
	}
	
	public async loadCategories(): Promise<void> {
		try {
			this.data = await this.categoriesStorage.getAll();
			this.state = DataStoreState.LOADED;
		} catch (error) {
			console.error('Unexpected error occured while loading categories', error);
			this.state = DataStoreState.ERROR;

			throw error;
		}
	}

	public async createCategory(createCategoryDto) {
		return this.categoriesStorage.create(createCategoryDto);
	}

	public async updateCategory(id, updateCategoryDto) {
		this.state = DataStoreState.LOADING;
		await this.categoriesStorage.update(id, updateCategoryDto);
		this.state = DataStoreState.LOADED;
	}

	public async delete(id) {
		await this.categoriesStorage.delete(id);
	}

	get isReady(): boolean {
		return this.state === DataStoreState.LOADED;
	}

	get loadedData() {
		return this.data;
	}
}
