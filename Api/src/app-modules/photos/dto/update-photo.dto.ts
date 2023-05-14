import { PartialType } from '@nestjs/mapped-types';
import { CreatePhotoDto } from './create-photo.dto';

export class UpdatePhotoDto extends PartialType(CreatePhotoDto)  {}

export interface UpdateManyPhotoDto extends UpdatePhotoDto {
    id: string;
}
