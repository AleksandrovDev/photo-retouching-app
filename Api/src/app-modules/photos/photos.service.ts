import * as fs from 'fs/promises';

import { BadRequestException, Injectable } from '@nestjs/common';
import { CreatePhotoDto } from './dto/create-photo.dto';
import { UpdateManyPhotoDto, UpdatePhotoDto } from './dto/update-photo.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Photo } from './entities/photo.entity';
import { Category } from 'src/app-modules/categories/entities/category.entity';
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
    const photoId = createPhotoDto.name;

    try {
      await fs.mkdir(`client/${photoId}`, { recursive: true });
    } catch (err) {
      return err;
    }

    const pathBefore = `client/${photoId}/${photoBefore.originalname}`;
    const pathAfter = `client/${photoId}/${photoAfter.originalname}`;

    await fs.writeFile(pathBefore, photoBefore.buffer, 'binary');
    await fs.writeFile(pathAfter, photoAfter.buffer, 'binary');

    const prefix = photoId + '/';
    const linkBefore = prefix + photoBefore.originalname;
    const linkAfter = prefix + photoAfter.originalname;

    const category = await this.categoryRepository.findOne({
      where: {
        id: createPhotoDto.categoryId,
      },
    });

    const newPhoto = this.photoRepository.create({
      ...createPhotoDto,
      id: photoId,
      category: category!,
      linkBefore,
      linkAfter,
      order: 0,
    });

    return this.photoRepository.save(newPhoto);
  }

  async findAll() {
    const photos = await this.photoRepository.find({
      relations: ['category'],
      order: {
        createdAt: "DESC",
      }
      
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

  async update(
    id: string,
    updatePhotoDto: UpdatePhotoDto,
    photoBefore?: any,
    photoAfter?: any,
  ) {
    // // TODO: Replace this. Think what to send from front in category
    const category = await this.categoryRepository.findOne({
      where: {
        id: updatePhotoDto.categoryId!,
      },
    });

    delete updatePhotoDto.categoryId;

    return this.photoRepository.update(
      {
        id: id,
      },
      {
        ...updatePhotoDto,
        category: category!,
        linkAfter: photoAfter
          ? await this.getNewLink(photoAfter, id)
          : undefined,
        linkBefore: photoBefore
          ? await this.getNewLink(photoBefore, id)
          : undefined,
      },
    );
  }

  updateMany(updatePhotoDtos: UpdateManyPhotoDto[]) {
    updatePhotoDtos.forEach(async (photo) => await this.update(photo.id, photo))
  }

  private async getNewLink(photo: any, id: string) {
    const prefix = 'http://localhost:9000/' + id + '/';
    const path = `client/${id}/${photo.originalname}`;
    await fs.writeFile(path, photo.buffer, 'binary');
    const newLink = prefix + photo.originalname;

    return newLink;
  }

  async remove(id: string) {
    const entity = await this.photoRepository.findOne({
      where: {
        id,
      },
    });
    if (entity) {
      return this.photoRepository.remove(entity);
    }
    return 'No such photo';
  }
}
