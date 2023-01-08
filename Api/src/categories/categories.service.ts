import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { Category } from './entities/category.entity';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category)
    private readonly categoryRepository: Repository<Category>,
  ) {}

  async create(createCategoryDto: CreateCategoryDto): Promise<Category | void> {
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

    const newCategory = this.categoryRepository.create(createCategoryDto);
    return this.categoryRepository.save(newCategory);
  }

  findAll(): Promise<Category[]> {
    return this.categoryRepository.find({
      select: ['name'],
    });
  }

  async findOne(id: string): Promise<Category | void> {
    try {
      const category = await this.categoryRepository.findOneOrFail({
        where: {
          id: id,
        },
      });
      return category;
    } catch (err) {
      throw new BadRequestException(`Category with id "${id}" doesn't exist.`);
    }
  }

  async update(
    id: string,
    updateCategoryDto: UpdateCategoryDto,
  ): Promise<Category> {
    const category = await this.findOne(id);
    const updatedCategory = { ...category, ...updateCategoryDto };

    return this.categoryRepository.save(updatedCategory);
  }

  async remove(id: string): Promise<Category> {
    const category = (await this.findOne(id)) as Category;

    await this.categoryRepository.softRemove(category);

    return category;
  }
}
