import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ColumnsService } from './columns.service';

@Controller('columns')
export class ColumnsController {
  constructor(private readonly columnsService: ColumnsService) {}

  @UseGuards(AuthGuard('jwt'))
  @Get(':id')
  findAll(@Param('id') id: string) {
    return this.columnsService.findAll(id);
  }
}
