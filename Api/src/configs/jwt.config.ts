import { ConfigService } from "@nestjs/config";
import { JwtModuleOptions } from "@nestjs/jwt";

const configService = new ConfigService();

console.log(configService.get('SECRET_KEY'));

export const jwtConfig: JwtModuleOptions = {
    secret: configService.get('SECRET_KEY'),
    signOptions: {
      expiresIn: '2h',
    }
}