import { Photo } from "../entities/photo.entity";

export class PhotoModel extends Photo {
  constructor(photo: Photo) {
    super();
    this.id = photo.id;
    this.name = photo.name;
    this.category = photo.category;
    this.description = photo.description;
    this.linkAfter = photo.linkAfter;
    this.linkBefore = photo.linkBefore;
  }
}