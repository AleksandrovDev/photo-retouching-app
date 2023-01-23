import { BaseStorage } from "../base/base.storage";
import { Category } from "./category";

export interface PostCategoryDto {
  name: string;
}
export interface CategoriesStorage extends BaseStorage<Category> {
  getAll(): Promise<Category[]>
  create(category: PostCategoryDto): Promise<Category>
}