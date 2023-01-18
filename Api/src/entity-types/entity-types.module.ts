import { Module } from '@nestjs/common';
import { EntityTypesService } from './entity-types.service';
import { EntityTypesController } from './entity-types.controller';
import { EntityType } from './entities/entity-type.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forFeature([EntityType])],
  controllers: [EntityTypesController],
  providers: [EntityTypesService]
})
export class EntityTypesModule {}
