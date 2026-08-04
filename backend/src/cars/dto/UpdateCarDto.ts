import { IsString, IsOptional, MaxLength } from 'class-validator';

export class UpdateCarDto {
  @IsOptional()
  @IsString()
  @MaxLength(20)
  registrationNumber!: string;

  @IsOptional()
  @IsString()
  @MaxLength(20)
  brand!: string;

  @IsOptional()
  @IsString()
  @MaxLength(20)
  model!: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  notes?: string;
}