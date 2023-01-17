import axios from 'axios';
import { Category } from '../../business/categories/category';

export interface PostCategoryDto {
  name: string;
}

interface CategoryDto extends PostCategoryDto {
  id: string;
}

export class CategoriesApi {
  async getCategories() {
    const res = await axios.get('http://localhost:9000/categories');
    console.log(res);
    return res.data
  }

  async postCategory(postCategoryDto: PostCategoryDto): Promise<Category> {
    const res = await axios.post('http://localhost:9000/categories', postCategoryDto);
    return res.data;
  }
}