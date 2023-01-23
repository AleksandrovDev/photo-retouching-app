import { BaseApiStorage } from "../api/base-api/base-api-storage";
import { Category } from "../business/categories/category";
import { EntityType } from "../business/entity-types/entity-type";
import { Photo } from "../business/photos/photo";

export interface AdminStorages {
  categoriesStorage: BaseApiStorage<Category>;
  entityTypesStorage: BaseApiStorage<EntityType>;
  photosStorage: BaseApiStorage<Photo>
}