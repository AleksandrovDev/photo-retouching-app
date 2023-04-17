import { ConfigService } from '@nestjs/config';
import { JwtModuleOptions } from '@nestjs/jwt';

const configService = new ConfigService();

export const accessJwtConfig: JwtModuleOptions = {
  secret: configService.get('ACCESS_SECRET_KEY'),
  signOptions: {
    expiresIn: '1h',
  },
};
