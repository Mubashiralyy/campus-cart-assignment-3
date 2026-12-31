// Part B1/B3 + E3: ProductsService. The service is where the real
// work happens: the controller (Part B1) calls these methods, and
// this class talks to the PostgreSQL database through TypeORM.
// React never talks to this file directly; data flows
// React -> controller -> service -> database, and back as JSON.
// Part B gave an in-memory array version; Part E moves storage to
// PostgreSQL through TypeORM, so this one file is the repository version
// keeping the same method names: findAll, findOne, create, findByCategory.
import { Inject, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './part-e-product.entity';
import { CreateProductDto } from './dto-part-c/part-c-create-product.dto';

// Part B1: @Injectable means NestJS can create this class and
// inject it into the controller constructor (dependency injection).
@Injectable()
export class ProductsService {
  // Part B3 + E3: NestJS fills both constructor values for us:
  // the Product repository (database access, Part E3) and the
  // CURRENCY value registered in the module (Part B3).
  constructor(
    // Part E: inject the TypeORM repository for the Product entity.
    @InjectRepository(Product)
    private readonly productsRepository: Repository<Product>,
    // Part B3: receive the "CURRENCY" provider value ("PKR").
    @Inject('CURRENCY') private readonly currency: string,
  ) {}

  // Part B1: return all products. Called by GET /products.
  // repository.find() reads every row from the product table.
  findAll(): Promise<Product[]> {
    return this.productsRepository.find();
  }

  // Part B1: return one product by id. Called by GET /products/:id.
  // findOneBy searches the table for the row with this id.
  findOne(id: number): Promise<Product | null> {
    return this.productsRepository.findOneBy({ id });
  }

  // Part E3: save a new product from the validated DTO.
  // The DTO already passed validation (Part C1) and the guard
  // (Part D2), so here we only build the entity and save it.
  create(dto: CreateProductDto): Promise<Product> {
    const product = this.productsRepository.create(dto);
    return this.productsRepository.save(product);
  }

  // Part E3: return all products in one category.
  // findBy returns only rows whose category matches, e.g. "books".
  findByCategory(category: string): Promise<Product[]> {
    return this.productsRepository.findBy({ category });
  }
}
