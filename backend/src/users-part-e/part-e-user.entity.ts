// Part E2: User entity. This becomes the user table in PostgreSQL.
// A user here is a seller: the same person who logs in (Part D2)
// and creates listings through the SellForm (Part I1).
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Product } from '../products-part-b-c-d-e/part-e-product.entity';

// Part E2: @Entity marks this class as a database table.
@Entity()
export class User {
  // Primary key: the database generates the id automatically.
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  email: string;

  // Part E2 relationship: ONE user has MANY products.
  // This matches @ManyToOne in the Product entity; together they
  // describe the one-to-many seller -> products relationship.
  @OneToMany(() => Product, (product) => product.user)
  products: Product[];
}
