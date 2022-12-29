import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CategoriesModule } from './categories/categories.module';
import { PhotosController } from './photos/photos.controller';

@Module({
  imports: [CategoriesModule],
  controllers: [AppController, PhotosController],
  providers: [AppService],
})
export class AppModule {}
