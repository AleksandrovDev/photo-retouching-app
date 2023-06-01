import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseInterceptors,
  UploadedFiles,
} from '@nestjs/common';
import { PhotosService } from './photos.service';
import { CreatePhotoDto } from './dto/create-photo.dto';
import { UpdateManyPhotoDto, UpdatePhotoDto } from './dto/update-photo.dto';
import { FileFieldsInterceptor } from '@nestjs/platform-express';
import { Public } from '../../common/decorators';

interface UploadedPhotos {
  photoAfter: Express.Multer.File[];
  photoBefore: Express.Multer.File[];
}

interface UploadedPhotosForUpdate extends Partial<UploadedPhotos> {}

@Controller('photos')
export class PhotosController {
  constructor(private readonly photosService: PhotosService) {}

  @Post()
  @UseInterceptors(
    FileFieldsInterceptor([
      {
        name: 'photoBefore',
      },
      {
        name: 'photoAfter',
      },
    ]),
  )
  create(
    @UploadedFiles() files: UploadedPhotos,
    @Body() createPhotoDto: CreatePhotoDto,
  ) {
    return this.photosService.create(
      createPhotoDto,
      files.photoBefore[0],
      files.photoAfter[0],
    );
  }

  @Public()
  @Get()
  findAll() {
    return this.photosService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.photosService.findOne(id);
  }

  @Patch('/updateMany')
  updateMany(@Body() updatePhotoDtos: UpdateManyPhotoDto[]) {
    return this.photosService.updateMany(updatePhotoDtos);
  }

  @Patch(':id')
  @UseInterceptors(
    FileFieldsInterceptor([
      {
        name: 'photoBefore',
      },
      {
        name: 'photoAfter',
      },
    ]),
  )
  update(
    @Param('id') id: string,
    @Body() updatePhotoDto: UpdatePhotoDto,
    @UploadedFiles()
    files: UploadedPhotosForUpdate,
  ) {
    if (files) {
      return this.photosService.update(
        id,
        updatePhotoDto,
        files.photoBefore?.[0],
        files.photoAfter?.[0],
      );
    }
    return this.photosService.update(id, updatePhotoDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.photosService.remove(id);
  }
}
