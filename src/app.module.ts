import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CatsModule } from './cats/cats.module';
import { CarsModule } from './cars/cars.module';

@Module({
  imports: [CatsModule, CarsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
