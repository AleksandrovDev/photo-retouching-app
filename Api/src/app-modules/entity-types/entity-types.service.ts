import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateEntityTypeDto } from './dto/create-entity-type.dto';
import { EntityTypeResponseDto } from './dto/entity-type-response.dto';
import { UpdateEntityTypeDto } from './dto/update-entity-type.dto';
import { EntityType } from './entities/entity-type.entity';

@Injectable()
export class EntityTypesService {
  constructor(
    @InjectRepository(EntityType)
    private readonly entityTypeRepository: Repository<EntityType>,
  ) {}
  create(createEntityTypeDto: CreateEntityTypeDto) {
    return 'This action adds a new entityType';
  }

  async findAll(): Promise<EntityTypeResponseDto[]> {
    const entityTypeEntities = await this.entityTypeRepository.find();
    const entityTypes = entityTypeEntities.map(
      (entityTypeEntity: EntityType) =>
        new EntityTypeResponseDto(entityTypeEntity),
    );
    return entityTypes;
  }

  findOne(id: number) {
    return `This action returns a #${id} entityType`;
  }

  update(id: number, updateEntityTypeDto: UpdateEntityTypeDto) {
    return `This action updates a #${id} entityType`;
  }

  remove(id: number) {
    return `This action removes a #${id} entityType`;
  }
}
