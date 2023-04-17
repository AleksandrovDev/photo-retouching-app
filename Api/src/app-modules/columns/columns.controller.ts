import { Controller, Get, Param } from '@nestjs/common';
import { ColumnsService } from './columns.service';

@Controller('columns')
export class ColumnsController {
  constructor(private readonly columnsService: ColumnsService) {}

  @Get(':id')
  findAll(@Param('id') id: string) {
    return this.columnsService.findAll(id);
  }
}
