import { AdminDataStores } from '../components/data-stores/admin.data-store';
import { CategoriesDataStore } from '../components/data-stores/categories.data-store';
import { EntityTypesDataStore } from '../components/data-stores/entity-types.data-store';
import { PhotosDataStore } from '../components/data-stores/photos.data-store';
import { AdminUiStores } from '../components/ui-stores/admin.ui-store';
import { CategoriesUiStore } from '../components/ui-stores/categories.ui-store';
import { EntityTypesUiStore } from '../components/ui-stores/entity-types.ui-store';
import { PhotosUiStore } from '../components/ui-stores/photos.ui-store';
import { AdminStorages } from './admin-storages';

export abstract class StoreFactory {
	public static createAdminDataStores(storages: AdminStorages) {
		const { categoriesStorage, photosStorage, entityTypesStorage } = storages;
		const categoriesDataStore = new CategoriesDataStore(categoriesStorage);
		const photosDataStore = new PhotosDataStore(photosStorage);
		const entityTypesDataStore = new EntityTypesDataStore(entityTypesStorage);
		return new AdminDataStores(categoriesDataStore, photosDataStore, entityTypesDataStore);
	}

	public static createAdminUiStores(dataStores: AdminDataStores) {
		const { categoriesDataStore, photosDataStore, entityTypesDataStore } = dataStores;

		const categoriesUiStore = new CategoriesUiStore(categoriesDataStore);
		const photosUiStore = new PhotosUiStore(photosDataStore);
		const entityTypesUiStore = new EntityTypesUiStore(entityTypesDataStore);

		return new AdminUiStores(categoriesUiStore, photosUiStore, entityTypesUiStore);
	}
}
