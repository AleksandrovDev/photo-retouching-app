import { IsNotEmpty, IsString } from "class-validator";

export class CreatePhotoDto {
  @IsString()
  @IsNotEmpty()
  name: string = '';

  @IsString()
  @IsNotEmpty()
  categoryId: string = '';

  @IsString()
  @IsNotEmpty()
  description: string = '';
}
