// Part B + E: ProductsService.
// Part B gave an in-memory array version; Part E moves storage to
// PostgreSQL through TypeORM, so this one file is the repository version
// keeping the same method names: findAll, findOne, create, findByCategory.
import { Inject, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './part-e-product.entity';
import { CreateProductDto } from './dto-part-c/part-c-create-product.dto';

@Injectable()
export class ProductsService {
  constructor(
    // Part E: inject the TypeORM repository for the Product entity.
    @InjectRepository(Product)
    private readonly productsRepository: Repository<Product>,
    // Part B3: receive the "CURRENCY" provider value ("PKR").
    @Inject('CURRENCY') private readonly currency: string,
  ) {}

  // Part B: return all products.
  findAll(): Promise<Product[]> {
    return this.productsRepository.find();
  }

  // Part B: return one product by id.
  findOne(id: number): Promise<Product | null> {
    return this.productsRepository.findOneBy({ id });
  }

  // Part E3: save a new product from the validated DTO.
  create(dto: CreateProductDto): Promise<Product> {
    const product = this.productsRepository.create(dto);
    return this.productsRepository.save(product);
  }

  // Part E3: return all products in one category.
  findByCategory(category: string): Promise<Product[]> {
    return this.productsRepository.findBy({ category });
  }
}
