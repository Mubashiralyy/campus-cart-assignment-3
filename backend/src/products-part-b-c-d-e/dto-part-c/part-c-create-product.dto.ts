// Part C1: CreateProductDto. DTO = the shape of data we accept
// when a seller creates a product. The SellForm (Part I1) sends
// JSON, the controller (Part C2) receives it as this DTO, and the
// ValidationPipe in main.ts checks every rule written below
// before the service (Part E3) is allowed to save anything.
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

// Each field below has rules. If any rule fails, NestJS replies
// HTTP 400 and the product is NOT saved.
export class CreateProductDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  // Title must be text, not empty, at least 3 characters.
  title: string;

  @IsNumber()
  @IsPositive()
  // Price must be a number bigger than 0 (so -50 is rejected).
  price: number;

  @IsIn(['books', 'stationery', 'electronics'])
  // Category can only be one of these three values.
  category: string;

  @IsOptional()
  @IsString()
  @MaxLength(200)
  // Description is optional, but if sent it is max 200 characters.
  description?: string;
}
