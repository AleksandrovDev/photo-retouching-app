import { Photo } from '../entities/photo.entity';

export class PhotoModel extends Photo {
  constructor(photo: Photo) {
    super();
    this.id = photo.id;
    this.name = photo.name;
    this.category = photo.category;
    this.model = photo.model;
    this.photographer = photo.photographer;
    this.description = photo.description;
    this.order = photo.order;
    this.linkAfter = photo.linkAfter;
    this.linkBefore = photo.linkBefore;
  }
}
