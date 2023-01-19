import { Module } from '@nestjs/common';
import { ServeStaticModule } from '@nestjs/serve-static';
import { TypeOrmModule } from '@nestjs/typeorm';
import { join } from 'path';
import { CategoriesModule } from './categories/categories.module';
import { PhotosModule } from './photos/photos.module';
import { ConfigModule } from '@nestjs/config';
import { EntityTypesModule } from './entity-types/entity-types.module';
import { configuration } from './configs/configuration';
import { typeOrmAsyncConfig } from './configs/typeorm.config';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: `${process.cwd()}/src/configs/envs/${process.env.NODE_ENV}.env`,
      isGlobal: true,
      load: [configuration]
    }),
    TypeOrmModule.forRootAsync(typeOrmAsyncConfig),
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', 'client'),
    }),
    CategoriesModule,
    PhotosModule,
    EntityTypesModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
