import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Car, CarSchema } from './schemas/CarSchema';
import { CarsService } from './cars.service';
import { CarsController } from './cars.controller';
@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: Car.name,
        schema: CarSchema,
      },
    ]),
  ],
  providers: [CarsService],
  controllers: [CarsController],
})
export class CarsModule {}
