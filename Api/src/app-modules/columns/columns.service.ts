import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Category } from '../categories/entities/category.entity';
import { Photo } from '../photos/entities/photo.entity';

@Injectable()
export class ColumnsService {
  constructor(
    @InjectRepository(Category)
    private readonly categoryRepository: Repository<Category>,
    @InjectRepository(Photo)
    private readonly photosRepository: Repository<Photo>,
  ) {}

  async findAll(id: string) {
    const repository = this.getRepositoryByEntityTypeId(id);
    const entities = await repository.find();
    if (entities.length) {
      return this.removeIdentityColumn(Object.keys(entities[0]));
    }

    return [];
  }

  private getRepositoryByEntityTypeId(entityTypeId: string) {
    switch (entityTypeId) {
      case 'photo':
        return this.photosRepository;
      case 'category':
        return this.categoryRepository;
      default:
        throw new BadRequestException(`Entity type with id ${entityTypeId} doesn't exist`)
    }
  }

  private removeIdentityColumn(columns: string[]) {
    columns.splice(columns.indexOf('identity'), 1);
    return columns;
  }
}
