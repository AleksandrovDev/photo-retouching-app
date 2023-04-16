import { Body, Controller, Post } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from './users.service';
import { LoginDto } from './dto/login.dto';

@Controller('auth')
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  @Post('login')
  async login(@Body() loginDto: LoginDto) {
    return this.usersService.login(loginDto, this.jwtService);
  }

  @Post('refresh')
  async refreshTokens(@Body() refreshTokenDto: any) {
    return this.usersService.refreshTokens(refreshTokenDto)
  }
}
