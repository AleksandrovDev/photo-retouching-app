import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CategoryResponseDto } from './dto/category-response.dto';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { Category } from './entities/category.entity';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category)
    private readonly categoryRepository: Repository<Category>,
  ) {}

  async create(
    createCategoryDto: CreateCategoryDto,
  ): Promise<CategoryResponseDto | void> {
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

    const newCategory = this.categoryRepository.create({
      ...createCategoryDto,
      id: createCategoryDto.name,
    }); // TODO: handle with id or without id creation
    const savedCategory = await this.categoryRepository.save(newCategory);

    return new CategoryResponseDto(savedCategory);
  }

  async findAll(): Promise<CategoryResponseDto[]> {
    const categoryEntities = await this.categoryRepository.find();
    const categories = categoryEntities.map(
      (category) => new CategoryResponseDto(category),
    );
    return categories;
  }

  async findOne(id: string): Promise<CategoryResponseDto | void> {
    try {
      const category = await this.categoryRepository.findOneOrFail({
        where: {
          id: id,
        },
      });
      return new CategoryResponseDto(category);
    } catch (err) {
      throw new BadRequestException(`Category with id "${id}" doesn't exist.`);
    }
  }

  async update(
    id: string,
    updateCategoryDto: UpdateCategoryDto,
  ): Promise<CategoryResponseDto> {
    const category = await this.categoryRepository.findOne({
      where: {
        id,
      },
    });
    const updatedCategory = { ...category, ...updateCategoryDto };

    const savedCategory = await this.categoryRepository.save(updatedCategory);

    return new CategoryResponseDto(savedCategory);
  }

  async remove(id: string): Promise<CategoryResponseDto> {
    const category = await this.categoryRepository.find({
      where: {
        id,
      },
    });

    await this.categoryRepository.softRemove(category);

    return new CategoryResponseDto(category[0]);
  }
}
