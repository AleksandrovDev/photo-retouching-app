import { Module } from '@nestjs/common';
import { ServeStaticModule } from '@nestjs/serve-static';
import { TypeOrmModule } from '@nestjs/typeorm';
import { join } from 'path';
import { CategoriesModule } from './categories/categories.module';
import { PhotosModule } from './photos/photos.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { EntityTypesModule } from './entity-types/entity-types.module';
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    CategoriesModule,
    PhotosModule,
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => {
        return ({
        type: 'postgres',
        host: configService.get('DB_HOST'),
        port: +configService.get<number>('DB_PORT')!,
        username: configService.get('DB_USERNAME'),
        password: configService.get('DB_PASSWORD'),
        database: configService.get('DB_NAME'),
        entitites: ['dist/**/entities/*.entity.js'],
        synchronize: true,
        autoLoadEntities: true,
        migrations: [
          'dist/src/db/migrations/*.js'
        ],
        cli: {
          migrationsDir: 'src/db/migrations'
        },
      })},
      inject: [ConfigService],
    }),
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', 'client'),
    }),
    EntityTypesModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {
}
