import { CategoriesStorage } from "../../business/categories/categories.storage";
import { Category } from "../../business/categories/category";
import { CategoriesApi, PostCategoryDto } from "./categories-api";

export class CategoriesApiStorage implements CategoriesStorage{
  constructor(private readonly api: CategoriesApi) {}

  public async getAll(): Promise<Category[]> {
    return this.api.getCategories();
  }

  public async create(category: PostCategoryDto) {
    return this.api.postCategory(category);
  }
  // we can build Category business model here
}