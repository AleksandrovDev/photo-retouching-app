import { Body, Controller, Post } from '@nestjs/common';

@Controller('login')
export class AuthenticationController {
  @Post()
  async login(@Body() loginDto: any) {
    return loginDto;
  }
}
