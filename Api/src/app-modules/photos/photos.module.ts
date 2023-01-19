import { Module } from '@nestjs/common';
import { PhotosService } from './photos.service';
import { PhotosController } from './photos.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Photo } from './entities/photo.entity';
import { CategoriesService } from 'src/app-modules/categories/categories.service';
import { Category } from 'src/app-modules/categories/entities/category.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Photo, Category])],
  controllers: [PhotosController],
  providers: [PhotosService, CategoriesService]
})

export class PhotosModule {}
