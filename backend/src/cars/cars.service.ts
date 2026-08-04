import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Car } from './schemas/CarSchema';
import { CreateCarDto } from './dto/CreateCarDto';
import { UpdateCarDto } from './dto/UpdateCarDto';
import { Types } from 'mongoose';
@Injectable()

export class CarsService {
  constructor(
    @InjectModel(Car.name)
    private readonly carModel: Model<Car>,
  ) {}

  async create(createCarDto: CreateCarDto): Promise<Car> {
    return this.carModel.create(createCarDto);
  }

  async getCarList(): Promise<Car[]> {
    return this.carModel.find().exec();
  }

  async getCarDetail(id: string): Promise<Car> {
    this.validateObjectId(id);
    const car = await this.carModel.findById(id).exec();

    if (!car) {
      throw new NotFoundException(`Car with id ${id} not found`);
    }
    return car;
  }

  async updateCar(id: string, updateCarDto: UpdateCarDto): Promise<Car> {
    this.validateObjectId(id);
    const car = await this.carModel
      .findByIdAndUpdate(id, updateCarDto, { new: true })
      .exec();

    if (!car) {
      throw new NotFoundException(`Car with ID ${id} not found`);
    }

    return car;
  }

  async deleteCar(id: string): Promise<Car> {
    this.validateObjectId(id);
    const car = await this.carModel.findByIdAndDelete(id).exec();

    if (!car) {
      throw new NotFoundException(`Car with ID ${id} not found`);
    }

    return car;
  }

  private validateObjectId(id: string): void {
  if (!Types.ObjectId.isValid(id)) {
    throw new BadRequestException(`Invalid car ID: ${id}`);
  }
}
}
