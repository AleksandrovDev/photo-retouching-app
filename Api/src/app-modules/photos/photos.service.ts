import * as fs from 'fs/promises';

import { BadRequestException, Injectable } from '@nestjs/common';
import { CreatePhotoDto } from './dto/create-photo.dto';
import { UpdatePhotoDto } from './dto/update-photo.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Photo } from './entities/photo.entity';
import { Category } from 'src/app-modules/categories/entities/category.entity';
import { BasePhotoDto } from './dto/base-photo.dto';
import { PhotoModel } from './dto/photo-model';

@Injectable()
export class PhotosService {
  constructor(
    @InjectRepository(Photo)
    private readonly photoRepository: Repository<Photo>,
    @InjectRepository(Category)
    private readonly categoryRepository: Repository<Category>,
  ) {}

  async create(
    createPhotoDto: CreatePhotoDto,
    photoBefore: any,
    photoAfter: any,
  ) {
    try {
      await fs.mkdir(`client/${createPhotoDto.name}`, { recursive: true });
    } catch (err) {
      return err;
    }

    const pathBefore = `client/${createPhotoDto.name}/${photoBefore.originalname}`;
    const pathAfter = `client/${createPhotoDto.name}/${photoAfter.originalname}`;

    await fs.writeFile(pathBefore, photoBefore.buffer, 'binary');
    await fs.writeFile(pathAfter, photoAfter.buffer, 'binary');

    const prefix = 'http://localhost:9000/' + createPhotoDto.name + '/';
    const linkBefore = prefix + photoBefore.originalname;
    const linkAfter = prefix + photoAfter.originalname;

    const category = await this.categoryRepository.findOne({
      where: {
        id: createPhotoDto.categoryId,
      },
    });

    const newPhoto = this.photoRepository.create({
      ...createPhotoDto,
      id: createPhotoDto.name,
      category: category!,
      linkBefore,
      linkAfter,
    });

    return this.photoRepository.save(newPhoto);
  }

  async findAll() {
    const photos = await this.photoRepository.find({
      relations: ['category'],
    });

    return photos.map((photo: Photo) => new PhotoModel(photo));
  }

  async findOne(id: string): Promise<PhotoModel | void> {
    try {
      const photo = await this.photoRepository.findOneOrFail({
        where: {
          id,
        },
      });
      return new PhotoModel(photo);
    } catch (err) {
      throw new BadRequestException(`Photo with id "${id}" doesn't exist`);
    }
  }

  update(id: number, updatePhotoDto: UpdatePhotoDto) {
    return `This action updates a #${id} photo`;
  }

  async remove(id: string) {
    const entity = await this.photoRepository.findOne({
      where: {
        id,
      }
    });
    if (entity) {
      return this.photoRepository.remove(entity);
    }
    return 'No such photo'
  }
}
