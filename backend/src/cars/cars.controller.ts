import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { CarsService } from './cars.service';
import { CreateCarDto } from './dto/CreateCarDto';

@Controller('cars')
export class CarsController {
  constructor(private carService: CarsService) {}

  @Post()
  createCar(@Body() createCarDto: CreateCarDto) {
    return this.carService.create(createCarDto);
  }

  @Get()
  getAllCars() {
    return this.carService.getCarList();
  }

  @Get(':id')
  getCarDetail(@Param('id') id:string) {
    return this.carService.getCarDetail(id);
  }
}
