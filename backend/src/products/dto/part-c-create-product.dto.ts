// Part (c)(i): CreateProductDto, validated by class-validator.
// With the global ValidationPipe (whitelist + transform) in main.ts,
// a bad payload (e.g. price -50) is rejected with HTTP 400, and an
// extra field such as isAdmin: true is stripped by whitelist.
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
