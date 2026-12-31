// Part B2 + B3: ProductsModule connects the products feature.
// It tells NestJS which controller and service to use.
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductsController } from './part-b-c-d-products.controller';
import { ProductsService } from './part-b-e-products.service';
import { Product } from './part-e-product.entity';

@Module({
  // Part E3: makes Repository<Product> ready to inject in service.
  imports: [TypeOrmModule.forFeature([Product])],
  controllers: [ProductsController],
  providers: [
    ProductsService,
    // Part B3: custom provider. Token is CURRENCY, value is PKR.
    { provide: 'CURRENCY', useValue: 'PKR' },
  ],
  // Part B2: other modules can also use ProductsService.
  exports: [ProductsService],
})
export class ProductsModule {}
