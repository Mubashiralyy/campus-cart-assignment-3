// Part E2: User entity. This class becomes the user table.
// A user is a seller who creates product listings.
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

  // Part E2: one user has many products.
  @OneToMany(() => Product, (product) => product.user)
  products: Product[];
}
