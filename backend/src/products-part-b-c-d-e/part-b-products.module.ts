// Part B2 + B3: ProductsModule. A module is the wiring box for one
// feature. This file tells NestJS: for the products feature use
// this controller (Part B1), create this service (Part B1/E3),
// register the CURRENCY value (Part B3), and load the Product
// table (Part E2). Without this module NestJS would not know
// these classes exist.
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductsController } from './part-b-c-d-products.controller';
import { ProductsService } from './part-b-e-products.service';
import { Product } from './part-e-product.entity';

@Module({
  // Part E: makes Repository<Product> available for injection.
  imports: [TypeOrmModule.forFeature([Product])],
  // Part B2: the controller that handles /products requests.
  controllers: [ProductsController],
  // Part B2: providers are classes NestJS creates and injects.
  // ProductsService is injected into the controller from here.
  providers: [
    ProductsService,
    // Part B3: custom provider, token "CURRENCY", value "PKR".
    { provide: 'CURRENCY', useValue: 'PKR' },
  ],
  // Part B2: exported so other modules can also use ProductsService
  // without creating a second copy.
  exports: [ProductsService],
})
export class ProductsModule {}
