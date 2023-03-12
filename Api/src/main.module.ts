import { Module } from '@nestjs/common';
import { ServeStaticModule } from '@nestjs/serve-static';
import { TypeOrmModule } from '@nestjs/typeorm';
import { join } from 'path';
import { CategoriesModule } from './app-modules/categories/categories.module';
import { PhotosModule } from './app-modules/photos/photos.module';
import { ConfigModule } from '@nestjs/config';
import { EntityTypesModule } from './app-modules/entity-types/entity-types.module';
import { configuration } from './configs/configuration';
import { typeOrmAsyncConfig } from './configs/typeorm.config';
import { ColumnsModule } from './app-modules/columns/columns.module';
import { UsersModule } from './app-modules/users/users.module';
import { JwtModule } from '@nestjs/jwt';
import { jwtConfig } from './configs/jwt.config';

@Module({
  imports: [
    // JwtModule.register(jwtConfig),
    ConfigModule.forRoot({
      envFilePath: `${process.cwd()}/src/configs/envs/${process.env.NODE_ENV}.env`,
      isGlobal: true,
      load: [configuration],
    }),
    JwtModule.register(jwtConfig),
    TypeOrmModule.forRootAsync(typeOrmAsyncConfig),
    ServeStaticModule.forRoot({
      rootPath: join(process.cwd(), 'client'),
    }),
    CategoriesModule,
    PhotosModule,
    EntityTypesModule,
    ColumnsModule,
    UsersModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
