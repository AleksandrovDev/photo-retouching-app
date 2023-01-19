import { Test, TestingModule } from '@nestjs/testing';
import { EntityTypesController } from './entity-types.controller';
import { EntityTypesService } from './entity-types.service';

describe('EntityTypesController', () => {
  let controller: EntityTypesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [EntityTypesController],
      providers: [EntityTypesService],
    }).compile();

    controller = module.get<EntityTypesController>(EntityTypesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
