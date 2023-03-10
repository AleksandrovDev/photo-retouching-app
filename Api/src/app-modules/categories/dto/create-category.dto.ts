import { IsNotEmpty, IsString } from 'class-validator';
import { Unique } from 'typeorm';

export class CreateCategoryDto {
  // @IsString()
  // @IsNotEmpty()
  id?: string;

  @IsString()
  @IsNotEmpty()
  name: string = '';
}
