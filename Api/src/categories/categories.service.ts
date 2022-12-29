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
      {
        name: 'Category 1',
        photos: [
          {
            before: '/static/media/IMG_9560-1-До.jpg',
            after: '/static/media/IMG_9560-1-После.jpg',
          },
        ],
      },
      {
        name: 'Category 2',
        photos: [
          {
            before: '/static/media//Lers59881-Цветокор.jpg',
            after: '/static/media/Lers59881-ЧБ-(1650).jpg',
          },
        ],
      },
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
