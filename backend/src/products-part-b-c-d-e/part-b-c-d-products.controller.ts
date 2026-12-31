// Part B1 + C2 + D2: ProductsController. The controller is the
// front door of the backend: it receives HTTP requests from React
// and passes the work to ProductsService. It does no database work
// itself. Route prefix "products" means every handler below starts
// with /products.
import { Body, Controller, Get, Param, ParseIntPipe, Post, UseGuards } from '@nestjs/common';
import { ProductsService } from './part-b-e-products.service';
import { CreateProductDto } from './dto-part-c/part-c-create-product.dto';
import { JwtAuthGuard } from '../authentication-part-d/part-d-jwt-auth.guard';

// Part B1: this decorator makes the class a controller for
// all routes starting with /products.
@Controller('products')
export class ProductsController {
  // Part B1: ProductsService is injected through the constructor.
  // The controller must not create it with `new`, because NestJS DI
  // supplies the shared instance with its own dependencies already wired.
  constructor(private readonly productsService: ProductsService) {}

  // Part B1: GET /products -> all products.
  // React ProductsPage (Part G2) fetches this to show the list.
  // The service gets products from the database and we return them
  // as JSON.
  @Get()
  findAll() {
    return this.productsService.findAll();
  }

  // Part B1: GET /products/:id -> one product.
  // ParseIntPipe is the part d pipe: it converts :id from string to
  // number and rejects non-numeric values.
  // The :id part of the URL (e.g. /products/5) is read with @Param.
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.productsService.findOne(id);
  }

  // Part C2: POST /products, body validated as CreateProductDto.
  // Part D2: only logged-in users may create a listing.
  @UseGuards(JwtAuthGuard)
  @Post()
  // @Body reads the JSON sent by SellForm (Part I1). The DTO rules
  // (Part C1) were already checked by the ValidationPipe, and the
  // guard (Part D2) already checked the user is logged in, so here
  // we simply hand the clean data to the service to save (Part E3).
  create(@Body() dto: CreateProductDto) {
    return this.productsService.create(dto);
  }
}
