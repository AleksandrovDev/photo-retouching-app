import { AdminDataStores } from "../components/data-stores/admin.data-store";
import { CategoriesDataStore } from "../components/data-stores/categories.data-store";
import { AdminUiStores } from "../components/ui-stores/admin.ui-store";
import { CategoriesUiStore } from "../components/ui-stores/categories.ui-store";
import { AdminStorages } from "./admin-storages";

export abstract class StoreFactory {
  public static createAdminDataStores(
    storages: AdminStorages
  ) {
    const {categoriesStorage} = storages;

    const categoriesDataStore = new CategoriesDataStore(categoriesStorage)
    return new AdminDataStores(categoriesDataStore);
  }

  public static createAdminUiStores(
    dataStores: AdminDataStores,
  ) {
    const {categoriesDataStore} = dataStores;

    const categoriesUiStore = new CategoriesUiStore(categoriesDataStore);
    return new AdminUiStores(categoriesUiStore);
  }
}