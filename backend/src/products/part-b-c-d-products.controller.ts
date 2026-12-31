// Part (b) + (c) + (d): ProductsController, route prefix "products".
import { Body, Controller, Get, Param, ParseIntPipe, Post, UseGuards } from '@nestjs/common';
import { ProductsService } from './part-b-e-products.service';
import { CreateProductDto } from './dto/part-c-create-product.dto';
import { JwtAuthGuard } from '../auth/part-d-jwt-auth.guard';

@Controller('products')
export class ProductsController {
  // Part (b)(i): ProductsService is injected through the constructor.
  // The controller must not create it with `new`, because NestJS DI
  // supplies the shared instance with its own dependencies already wired.
  constructor(private readonly productsService: ProductsService) {}

  // Part (b)(i): GET /products -> all products.
  @Get()
  findAll() {
    return this.productsService.findAll();
  }

  // Part (b)(i): GET /products/:id -> one product.
  // ParseIntPipe is the part (d) pipe: it converts :id from string to
  // number and rejects non-numeric values.
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.productsService.findOne(id);
  }

  // Part (c)(ii): POST /products, body validated as CreateProductDto.
  // Part (d)(ii): only logged-in users may create a listing.
  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Body() dto: CreateProductDto) {
    return this.productsService.create(dto);
  }
}
