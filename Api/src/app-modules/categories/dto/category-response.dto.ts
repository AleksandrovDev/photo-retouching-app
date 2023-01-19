import { Category as Category } from "../entities/category.entity";

export class CategoryResponseDto {
  id: string;
  name: string;

  constructor(categoryEntity: Category) {
    this.id = categoryEntity.id;
    this.name = categoryEntity.name;
  }
}