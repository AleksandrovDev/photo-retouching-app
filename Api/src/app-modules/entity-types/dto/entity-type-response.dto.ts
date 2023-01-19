import { OmitType } from "@nestjs/mapped-types";
import { EntityType } from "../entities/entity-type.entity";

export class EntityTypeResponseDto extends OmitType(EntityType, ['identity']) {
  constructor(entityTypeEntity: EntityType) {
    super();
    this.id = entityTypeEntity.id;
    this.name = entityTypeEntity.name;
    this.namePlural = entityTypeEntity.namePlural;
  }
}