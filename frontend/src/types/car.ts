export interface Car {
  _id: string;
  registrationNumber: string;
  brand: string;
  model: string;
  notes?: string;
}

export interface CreateCarDto {
  registrationNumber: string;
  brand: string;
  model: string;
  notes?: string;
}

export interface UpdateCarDto {
  registrationNumber?: string;
  brand?: string;
  model?: string;
  notes?: string;
}