import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CategoryModel } from './dto/category-model.dto';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { Category } from './entities/category.entity';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category)
    private readonly categoryRepository: Repository<Category>,
  ) {}

  async create(createCategoryDto: CreateCategoryDto): Promise<CategoryModel | void> {
    const existingCategory = await this.categoryRepository.find({
      where: [
        {
          name: createCategoryDto.name,
        },
        {
          id: createCategoryDto.id,
        },
      ],
    });

    if (existingCategory.length) {
      throw new BadRequestException(
        'Category with such id or name already exists.',
      );
    }

    const newCategory = this.categoryRepository.create({...createCategoryDto, id: 'asdas'}); // TODO: handle with id or without id creation
    const savedCategory = await this.categoryRepository.save(newCategory);

    return new CategoryModel(savedCategory);
  }

  async findAll(): Promise<CategoryModel[]> {
    const categoryEntities = await this.categoryRepository.find();
    const categories = categoryEntities.map((category) => new CategoryModel(category));
    return categories;
  }

  async findOne(id: string): Promise<CategoryModel | void> {
    try {
      const category = await this.categoryRepository.findOneOrFail({
        where: {
          id: id,
        },
      });
      return new CategoryModel(category);
    } catch (err) {
      throw new BadRequestException(`Category with id "${id}" doesn't exist.`);
    }
  }

  async update(
    id: string,
    updateCategoryDto: UpdateCategoryDto,
  ): Promise<CategoryModel> {
    const category = await this.findOne(id);
    const updatedCategory = { ...category, ...updateCategoryDto };

    const savedCategory = await this.categoryRepository.save(updatedCategory);

    return new CategoryModel(savedCategory);
  }

  async remove(id: string): Promise<CategoryModel> {
    const category = (await this.findOne(id)) as Category;

    await this.categoryRepository.softRemove(category);

    return new CategoryModel(category);
  }
}
