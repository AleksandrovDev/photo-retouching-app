import { IsNotEmpty, IsString } from 'class-validator';

// TODO: Use validation method
// TODO: Fix initial update after first added item
export class CreatePhotoDto {
  @IsString()
  @IsNotEmpty()
  categoryId: string;

  @IsString()
  name: string;

  @IsString()
  model: string;

  @IsString()
  photographer: string;

  @IsString()
  description: string;
}
