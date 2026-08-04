import apiClient from '../api/client';
import type {
  Car,
  CreateCarDto,
  UpdateCarDto,
} from '../types/car';

export const getCars = async (): Promise<Car[]> => {
  const response = await apiClient.get<Car[]>('/cars');
  return response.data;
};

export const getCar = async (id: string): Promise<Car> => {
  const response = await apiClient.get<Car>(`/cars/${id}`);
  return response.data;
};

export const createCar = async (
  data: CreateCarDto,
): Promise<Car> => {
  const response = await apiClient.post<Car>('/cars', data);
  return response.data;
};

export const updateCar = async (
  id: string,
  data: UpdateCarDto,
): Promise<Car> => {
  const response = await apiClient.patch<Car>(
    `/cars/${id}`,
    data,
  );
  return response.data;
};

export const deleteCar = async (id: string): Promise<Car> => {
  const response = await apiClient.delete<Car>(`/cars/${id}`);
  return response.data;
};