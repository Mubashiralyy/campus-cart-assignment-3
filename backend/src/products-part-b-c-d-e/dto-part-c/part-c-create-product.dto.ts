// Part C1: CreateProductDto. These are the rules for new product data.
// If any rule fails, NestJS sends HTTP 400 and nothing is saved.
import {
  IsIn,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export class CreateProductDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  title: string;

  @IsNumber()
  @IsPositive()
  price: number;

  @IsIn(['books', 'stationery', 'electronics'])
  category: string;

  @IsOptional()
  @IsString()
  @MaxLength(200)
  description?: string;
}
