import { BadRequestException, Injectable } from '@nestjs/common';
import { CategoriesService } from '../categories/categories.service';
import { PhotosService } from '../photos/photos.service';

@Injectable()
export class ColumnsService {
  constructor(
    private readonly photosService: PhotosService,
    private readonly categoriesService: CategoriesService,
  ) {}

  async findAll(id: string) {
    const service = this.getServiceByEntityTypeId(id);
    const entities = await service.findAll();
    if (entities.length) {
      return Object.keys(entities[0]);
    }
    return [];
  }

  private getServiceByEntityTypeId(entityTypeId: string) {
    switch (entityTypeId) {
      case 'photo':
        return this.photosService;
      case 'category':
        return this.categoriesService;
      default:
        throw new BadRequestException(`Entity type with id ${entityTypeId} doesn't exist`)
    }
  }
}
