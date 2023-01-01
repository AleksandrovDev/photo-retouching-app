import * as fs from 'fs/promises';

import { Injectable } from '@nestjs/common';
import { CreatePhotoDto } from './dto/create-photo.dto';
import { UpdatePhotoDto } from './dto/update-photo.dto';

@Injectable()
export class PhotosService {
  private readonly path = __dirname + '/photos.json';

  create(createPhotoDto: CreatePhotoDto) {
    
    return this.addNewPhotoToJson(createPhotoDto);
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

  async addNewPhotoToJson(createPhotoDto: CreatePhotoDto) {
    try {
      const photos = await this.extractAllPhotos();
      photos.push(createPhotoDto);

      const buffer = Buffer.from(JSON.stringify(photos));

      fs.writeFile(this.path, buffer,  {flag: 'w+'});
    } catch (e) {
      return e;
    }

    return 'Photo has been added';
  }

  async extractAllPhotos() {
    const file = await fs.open(this.path, 'a+');
    const fileContent = (await file.readFile('utf8')).toString();
    file.close();
    return  fileContent ? JSON.parse(fileContent) : [];
  }
}
