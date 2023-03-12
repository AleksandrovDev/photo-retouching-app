import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UploadedFile,
  UseInterceptors,
  UploadedFiles,
  Req,
  UseGuards,
} from '@nestjs/common';
import { PhotosService } from './photos.service';
import { CreatePhotoDto } from './dto/create-photo.dto';
import { UpdatePhotoDto } from './dto/update-photo.dto';
import {
  FileFieldsInterceptor,
  FileInterceptor,
  FilesInterceptor,
} from '@nestjs/platform-express';
import { AuthGuard } from '@nestjs/passport';

@Controller('photos')
export class PhotosController {
  constructor(private readonly photosService: PhotosService) {}

  @UseGuards(AuthGuard('jwt'))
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
  create(@UploadedFiles() files: any, @Body() createPhotoDto: CreatePhotoDto) {
    return this.photosService.create(
      createPhotoDto,
      files.photoBefore[0],
      files.photoAfter[0],
    );
  }

  @Get()
  findAll() {
    return this.photosService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.photosService.findOne(id);
  }

  @UseGuards(AuthGuard('jwt'))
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
    @UploadedFiles() files: any,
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

  @UseGuards(AuthGuard('jwt'))
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.photosService.remove(id);
  }
}
