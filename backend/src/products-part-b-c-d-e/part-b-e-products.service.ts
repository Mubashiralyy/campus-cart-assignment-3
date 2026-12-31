// Part B3 + E3: ProductsService does the real work.
// The controller calls these methods, and this class talks
// to the database through the Product repository.
import { Inject, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './part-e-product.entity';
import { CreateProductDto } from './dto-part-c/part-c-create-product.dto';

@Injectable()
export class ProductsService {
  constructor(
    // Part E3: repository for reading/saving products in database.
    @InjectRepository(Product)
    private readonly productsRepository: Repository<Product>,
    // Part B3: value of the CURRENCY provider, which is "PKR".
    @Inject('CURRENCY') private readonly currency: string,
  ) {}

  // Part B1: get all products from database.
  findAll() {
    return this.productsRepository.find();
  }

  // Part B1: get one product by its id.
  findOne(id: number) {
    return this.productsRepository.findOneBy({ id });
  }

  // Part E3: make a new product from dto and save it.
  create(dto: CreateProductDto) {
    const product = this.productsRepository.create(dto);
    return this.productsRepository.save(product);
  }

  // Part E3: get all products of one category, e.g. "books".
  findByCategory(category: string) {
    return this.productsRepository.findBy({ category });
  }
}
