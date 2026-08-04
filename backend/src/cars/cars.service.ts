import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Car } from './schemas/CarSchema';
import { CreateCarDto } from './dto/CreateCarDto';
@Injectable()
export class CarsService {
  constructor(
    @InjectModel(Car.name)
    private readonly carModel: Model<Car>,
  ) {}

  async create(createCarDto: CreateCarDto): Promise<Car> {
    return this.carModel.create(createCarDto);
  }

  async getCarList(): Promise<Car[]>  {
  return this.carModel.find().exec();
  }

  async getCarDetail(id: string): Promise<Car | null> {
  return this.carModel.findById(id).exec();
}
  async update() {}

  async delete() {}
}