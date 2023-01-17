import { UiStoreState } from ".";
import { PostCategoryDto } from "../../api/categories/categories-api";
import { Category } from "../../business/categories/category";
import { CategoriesDataStore } from "../data-stores/categories.data-store";

export class CategoriesUiStore {
  protected state: UiStoreState;

  protected selectedCategory: Category;

  constructor(protected readonly categoriesDataStore: CategoriesDataStore) {}

  public async createCategory(createCategoryDto: PostCategoryDto) {
    const newCategory = await this.categoriesDataStore.createCategory(createCategoryDto);
    return newCategory;
  }
}