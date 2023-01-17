import { DataStoreState } from ".";
import { PostCategoryDto } from "../../api/categories/categories-api";
import { CategoriesStorage } from "../../business/categories/categories.storage";
import { Category } from "../../business/categories/category";

export class CategoriesDataStore {
  protected state: DataStoreState = DataStoreState.LOADING;

  protected categories: Category[] = [];

  constructor(private readonly categoriesStorage: CategoriesStorage) {}

  public get data() {
    return 'I am data';
  }

  public async loadCategories(): Promise<void> {
    try {
      this.categories = await this.categoriesStorage.getAll();
    } catch(error) {
      console.error('Unexpected error occured while loading categories', error);
      this.state = DataStoreState.ERROR;

      throw error;
    }
  }

  public async createCategory(createCategoryDto: PostCategoryDto) {
    return this.categoriesStorage.create(createCategoryDto);
  }
}