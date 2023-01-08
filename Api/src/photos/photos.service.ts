import * as fs from 'fs/promises';

import { Injectable } from '@nestjs/common';
import { CreatePhotoDto } from './dto/create-photo.dto';
import { UpdatePhotoDto } from './dto/update-photo.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Photo } from './entities/photo.entity';

@Injectable()
export class PhotosService {
  constructor(
    @InjectRepository(Photo)
    private readonly photoRepository: Repository<Photo>,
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

    const newPhoto = this.photoRepository.create({...createPhotoDto, linkBefore, linkAfter});

    return this.photoRepository.save(newPhoto);
  }

  async findAll() {
    return this.photoRepository.find();
  }

  findOne(id: number) {
    return `This action returns a #${id} photo`;
  }

  update(id: number, updatePhotoDto: UpdatePhotoDto) {
    return `This action updates a #${id} photo`;
  }

  remove(id: number) {
    return `This action removes a #${id} photo`;
  }
}
