import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { CarsService } from './cars.service';
import { CreateCarDto } from './dto/CreateCarDto';
import { UpdateCarDto } from './dto/UpdateCarDto';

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
  getCarDetail(@Param('id') id: string) {
    return this.carService.getCarDetail(id);
  }

  @Delete(':id')
  deleteCar(@Param('id') id: string) {
    return this.carService.deleteCar(id);
  }

  @Patch(':id')
  updateCar(@Param('id') id: string, @Body() updateCarDto: UpdateCarDto) {
    return this.carService.updateCar(id, updateCarDto);
  }
}
