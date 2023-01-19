import { Test, TestingModule } from '@nestjs/testing';
import { EntityTypesService } from './entity-types.service';

describe('EntityTypesService', () => {
  let service: EntityTypesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [EntityTypesService],
    }).compile();

    service = module.get<EntityTypesService>(EntityTypesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
