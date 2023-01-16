import { Category as Category } from "../entities/category.entity";

export class CategoryModel {
  id: string;
  name: string;

  constructor(categoryEntity: Category) {
    this.id = categoryEntity.id;
    this.name = categoryEntity.name;
  }
}