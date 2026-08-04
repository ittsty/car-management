import { IsString, IsNotEmpty, IsOptional, MaxLength } from 'class-validator';

export class CreateCarDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(20)
  registrationNumber!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(20)
  brand!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(20)
  model!: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  notes?: string;
}