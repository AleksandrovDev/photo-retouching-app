import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { EntityTypesService } from './entity-types.service';
import { CreateEntityTypeDto } from './dto/create-entity-type.dto';
import { UpdateEntityTypeDto } from './dto/update-entity-type.dto';
import { EntityTypeResponseDto } from './dto/entity-type-response.dto';
import { AuthGuard } from '@nestjs/passport';

@UseGuards(AuthGuard('jwt'))
@Controller('entity-types')
export class EntityTypesController {
  constructor(private readonly entityTypesService: EntityTypesService) {}

  @Post()
  create(@Body() createEntityTypeDto: CreateEntityTypeDto) {
    return this.entityTypesService.create(createEntityTypeDto);
  }

  @Get()
  findAll(): Promise<EntityTypeResponseDto[]> {
    return this.entityTypesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.entityTypesService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateEntityTypeDto: UpdateEntityTypeDto,
  ) {
    return this.entityTypesService.update(+id, updateEntityTypeDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.entityTypesService.remove(+id);
  }
}
