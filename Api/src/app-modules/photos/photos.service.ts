import * as fs from 'fs/promises';
import * as path from 'path';

import { BadRequestException, Injectable } from '@nestjs/common';
import { CreatePhotoDto } from './dto/create-photo.dto';
import { UpdateManyPhotoDto, UpdatePhotoDto } from './dto/update-photo.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Photo } from './entities/photo.entity';
import { Category } from 'src/app-modules/categories/entities/category.entity';
import { PhotoModel } from './dto/photo-model';


// TODO: When update photo file save it with new hash, or it won't be updated due to caching inside nginx
@Injectable()
export class PhotosService {
  constructor(
    @InjectRepository(Photo)
    private readonly photoRepository: Repository<Photo>,
    @InjectRepository(Category)
    private readonly categoryRepository: Repository<Category>,
  ) {}

  public async create(
    createPhotoDto: CreatePhotoDto,
    photoBefore: Express.Multer.File,
    photoAfter: Express.Multer.File,
  ) {
    const photoId = createPhotoDto.name;

    try {
      await fs.mkdir(`client/images/${photoId}`, { recursive: true });
    } catch (err) {
      return err;
    }

    const pathBefore = `client/images/${photoId}/${photoBefore.originalname}`;
    const pathAfter = `client/images/${photoId}/${photoAfter.originalname}`;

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

  public async findAll() {
    const photos = await this.photoRepository.find({
      relations: ['category'],
      order: {
        createdAt: 'DESC',
      },
    });

    return photos.map((photo: Photo) => new PhotoModel(photo));
  }

  public async findOne(id: string): Promise<PhotoModel | void> {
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

  public async update(
    id: string,
    updatePhotoDto: UpdatePhotoDto,
    photoBefore?: Express.Multer.File,
    photoAfter?: Express.Multer.File,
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
          ? await this.writeFileAndGetNewLink(photoAfter, id)
          : undefined,
        linkBefore: photoBefore
          ? await this.writeFileAndGetNewLink(photoBefore, id)
          : undefined,
      },
    );
  }

  public updateMany(updatePhotoDtos: UpdateManyPhotoDto[]): void {
    updatePhotoDtos.forEach(
      async (photo) => await this.update(photo.id, photo),
    );
  }

  private async writeFileAndGetNewLink(photo: Express.Multer.File, id: string) {
    const prefix = id + '/';
    const path = `client/images/${id}/${photo.originalname}`;

    try {
      await fs.writeFile(path, photo.buffer, 'binary');

      const currentDir = `client/images/${id}`;
      await this.removeFileWithOldFormatIfExists(
        currentDir,
        photo.originalname,
      );
    } catch (e) {}

    const newLink = prefix + photo.originalname;

    return newLink;
  }

  public async removeFileWithOldFormatIfExists(
    directory: string,
    newNameWithFormat: string,
  ) {
    const files = await fs.readdir(directory);
    const fileNameWithoutFormat = newNameWithFormat
      .split('.')
      .slice(0, -1)
      .join('');
    const newFormat = newNameWithFormat.split('.').slice(-1).join('');

    await Promise.all(
      files.map(async (fileName) => {
        const format = fileName.split('.').slice(-1).join('');
        if (fileName.includes(fileNameWithoutFormat) && format !== newFormat) {
          await fs.unlink(directory + '/' + fileName);
        }
      }),
    );

    return files;
  }

  public async remove(id: string) {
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
