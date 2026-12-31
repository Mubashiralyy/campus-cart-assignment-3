// Part E2: User entity. One user (seller) has many products.
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Product } from '../products-part-b-c-d-e/part-e-product.entity';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  email: string;

  @OneToMany(() => Product, (product) => product.user)
  products: Product[];
}
