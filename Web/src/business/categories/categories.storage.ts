import { PostCategoryDto } from "../../api/categories/categories-api";
import { Category } from "./category";

export interface CategoriesStorage {
  getAll(): Promise<Category[]>
  create(category: PostCategoryDto): Promise<Category>
}