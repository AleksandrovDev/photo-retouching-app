import { Injectable } from '@nestjs/common';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';

const crypto = require('crypto');

@Injectable()
export class CategoriesService {
  create(createCategoryDto: CreateCategoryDto) {
    const createCategoryDtoWithId = {
      id: crypto.randomUUID(),
      ...createCategoryDto,
    }
    return createCategoryDtoWithId;
  }

  findAll() {
    return [
     'category1', 'category2'
    ];
  }

  findOne(id: number) {
    return `This action returns a #${id} category`;
  }

  update(id: number, updateCategoryDto: UpdateCategoryDto) {
    return `This action updates a #${id} category`;
  }

  remove(id: number) {
    return `This action removes a #${id} category`;
  }
}
