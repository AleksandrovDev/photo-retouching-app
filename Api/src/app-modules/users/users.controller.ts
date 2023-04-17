import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Res,
  UseGuards,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { LoginDto } from './dto/login.dto';
import { AuthResponse } from './types';
import { RefreshTokenGuard } from '../../common/guards';
import {
  GetCurrentUser,
  GetCurrentUserLogin,
  Public,
} from '../../common/decorators';
import { Request, Response } from 'express';
import { ConfigService } from '@nestjs/config';

@Controller('auth')
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
    private readonly configService: ConfigService,
  ) {}

  @Post('signup')
  @HttpCode(HttpStatus.CREATED)
  async signUp(@Body() signUpDto: LoginDto): Promise<AuthResponse> {
    return this.usersService.signUp(signUpDto);
  }

  @Public()
  @Post('login')
  @HttpCode(HttpStatus.OK)
  async login(
    @Body() loginDto: LoginDto,
    @Res({ passthrough: true }) res: Response,
  ): Promise<AuthResponse> {
    const authResponse = await this.usersService.login(loginDto);
    res.cookie('refreshToken', authResponse.refreshToken, {
      httpOnly: true,
      maxAge: this.configService.get('refreshTokenExpirationPeriod') * 1000,
    });

    return {
      accessToken: authResponse.accessToken,
      login: authResponse.login,
    };
  }

  @Public()
  @UseGuards(RefreshTokenGuard)
  @Get('refresh')
  @HttpCode(HttpStatus.OK)
  async refreshTokens(
    @GetCurrentUserLogin() login: string,
    @GetCurrentUser('refreshToken') refreshToken: string,
  ) {
    return this.usersService.refreshTokens(login, refreshToken);
  }

  @Post('logout')
  @HttpCode(HttpStatus.OK)
  async logout(@GetCurrentUserLogin() login: string) {
    return this.usersService.logout(login);
  }
}
