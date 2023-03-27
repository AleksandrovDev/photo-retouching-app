import { ConfigService } from '@nestjs/config';
import { JwtModuleOptions } from '@nestjs/jwt';

const configService = new ConfigService();

// console.log(configService.get('SECRET_KEY'));

export const jwtConfig: JwtModuleOptions = {
  secret: configService.get('SECRET_KEY'),
  signOptions: {
    expiresIn: '1h',
    // TODO: make sure that when token expires we cant call endpoints
    // TODO: Think about refreshing token. Handle token expiration.
  },
};
