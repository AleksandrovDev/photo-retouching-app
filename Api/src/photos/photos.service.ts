import * as fs from 'fs/promises';

import { Injectable } from '@nestjs/common';
import { CreatePhotoDto } from './dto/create-photo.dto';
import { UpdatePhotoDto } from './dto/update-photo.dto';
import { Photo } from './entities/photo.entity';

@Injectable()
export class PhotosService {
  private readonly path = __dirname + '/photos.json';

  async create(createPhotoDto: CreatePhotoDto, photoBefore: any, photoAfter: any) {
    try {
      await fs.mkdir(`client/${createPhotoDto.name}`, {recursive: true});
    } catch (err) {
      return err;
    }

    const linkBefore  = `client/${createPhotoDto.name}/${photoBefore.originalname}`;
    const linkAfter  = `client/${createPhotoDto.name}/${photoAfter.originalname}`;
    

    await fs.writeFile(linkBefore, photoBefore.buffer, 'binary')
    await fs.writeFile(linkAfter, photoAfter.buffer, 'binary')
  
    return this.addNewPhotoToJson(createPhotoDto, photoBefore.originalname, photoAfter.originalname);
  }

  findAll() {
    return this.extractAllPhotos();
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

  async addNewPhotoToJson(createPhotoDto: CreatePhotoDto, photoBefore: string, photoAfter: string) {
    try {
      const photos = await this.extractAllPhotos();

      const lastId = photos.reduce((res: number, curr: Photo) => Math.max(res, +curr.id), 0);
  
      const prefix = 'http://localhost:9000/' + createPhotoDto.name + '/';

      const linkBefore = prefix + photoBefore;
      const linkAfter  = prefix + photoAfter;

      photos.push({...createPhotoDto, id: lastId + 1,  linkBefore, linkAfter });

      const buffer = Buffer.from(JSON.stringify(photos));

      fs.writeFile(this.path, buffer,  {flag: 'w+'});
    } catch (e) {
      return e;
    }

    return {...createPhotoDto};
  }

  async extractAllPhotos() {
    const file = await fs.open(this.path, 'a+');
    const fileContent = (await file.readFile('utf8')).toString();
    file.close();
    return  fileContent ? JSON.parse(fileContent) : [];
  }
}
