// Part B1 + C2 + D2: ProductsController receives requests from React
// and gives the work to ProductsService. All routes start with /products.
import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ProductsService } from './part-b-e-products.service';
import { CreateProductDto } from './dto-part-c/part-c-create-product.dto';
import { JwtAuthGuard } from '../authentication-part-d/part-d-jwt-auth.guard';

@Controller('products')
export class ProductsController {
  // Part B1: NestJS injects the service here (dependency injection).
  // We never write new ProductsService() ourselves.
  constructor(private readonly productsService: ProductsService) {}

  // Part B1: GET /products -> all products.
  @Get()
  findAll() {
    return this.productsService.findAll();
  }

  // Part B1: GET /products/:id -> one product.
  // ParseIntPipe (Part D pipe) changes id from string to number.
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.productsService.findOne(id);
  }

  // Part C2 + D2: POST /products -> create a product.
  // Guard checks login, DTO checks the data, service saves it.
  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Body() dto: CreateProductDto) {
    return this.productsService.create(dto);
  }
}
