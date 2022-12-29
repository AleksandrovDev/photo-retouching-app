import { IsNotEmpty, IsString } from "class-validator";

export class CreateCategoryDto {
  // TODO add validation
  // @IsString()
  // @IsNotEmpty()
  public name: string;

  // public description: string;
}
