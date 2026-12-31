// Part (b)(ii) + (b)(iii): ProductsModule.
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductsController } from './part-b-c-d-products.controller';
import { ProductsService } from './part-b-e-products.service';
import { Product } from './part-e-product.entity';

@Module({
  // Part (e): makes Repository<Product> available for injection.
  imports: [TypeOrmModule.forFeature([Product])],
  controllers: [ProductsController],
  providers: [
    ProductsService,
    // Part (b)(iii): custom provider, token "CURRENCY", value "PKR".
    { provide: 'CURRENCY', useValue: 'PKR' },
  ],
  // Exported so other modules can use ProductsService.
  exports: [ProductsService],
})
export class ProductsModule {}
