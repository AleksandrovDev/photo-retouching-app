import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';
import { AppModule } from './main.module';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  
  app.enableCors({
    origin: ['http://localhost:3000'],
  });

  app.useStaticAssets(join(__dirname, '..', 'client'));

  app.useGlobalPipes(new ValidationPipe());

  await app.listen(9000);
  
}
bootstrap();
